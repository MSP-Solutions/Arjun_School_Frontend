'use client';

import { Cell, Pie, PieChart, PieLabelRenderProps } from 'recharts';

interface PieChartProps {
  totalTeacherData?: number;
  totalBlogsData?: number;
  totalAlumniData?: number;
  totalEventData?: number;
  isAnimationActive?: boolean;
}

const RADIAN = Math.PI / 180;
const COLORS = ['#0088FE', '#00C49F', '#FFBB28', "#7028ff"];

const renderCustomizedLabel = ({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  percent,
}: PieLabelRenderProps) => {
  if (cx == null || cy == null || innerRadius == null || outerRadius == null) {
    return null;
  }

  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = Number(cx) + radius * Math.cos(-(midAngle ?? 0) * RADIAN);
  const y = Number(cy) + radius * Math.sin(-(midAngle ?? 0) * RADIAN);

  return (
    <text
      x={x}
      y={y}
      fill="white"
      textAnchor={x > Number(cx) ? 'start' : 'end'}
      dominantBaseline="central"
      className="text-sm font-semibold"
    >
      {`${((percent ?? 0) * 100).toFixed(0)}%`}
    </text>
  );
};

export default function PieChartWithCustomizedLabel({
  totalTeacherData,
  totalBlogsData,
  totalAlumniData,
  totalEventData,
  isAnimationActive = true,
}: PieChartProps) {
  const data = [
    { name: 'Teachers', value: totalTeacherData ?? 0 },
    { name: 'Blogs', value: totalBlogsData ?? 0 },
    { name: 'Alumni', value: totalAlumniData ?? 0 },
    { name: 'Events', value: totalEventData ?? 0 },
  ];

  return (
    <PieChart width={350} height={350}>
      <Pie
        data={data}
        dataKey="value"
        cx="50%"
        cy="50%"
        outerRadius={120}
        labelLine={false}
        label={renderCustomizedLabel}
        isAnimationActive={isAnimationActive}
      >
        {data.map((entry, index) => (
          <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
        ))}
      </Pie>
    </PieChart>
  );
}
