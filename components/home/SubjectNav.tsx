import Link from 'next/link';
import React from 'react';
import Container from '../sheared/Container';

// JSON-like data for navigation
const navItems = [
  { label: 'Admission', href: '/admission' },
  { label: 'Departments', href: '/departments' },
  { label: 'Science Faculty', href: '/science-faculty' },
  { label: 'Management Faculty', href: '/management-faculty' },
  { label: 'Law Faculty', href: '/law-faculty' },
  { label: 'Downloads', href: '/downloads' },
  { label: 'Online Payment', href: '/online-payment' },
];

const SubjectNav = () => {
  return (
    <Container className="flex flex-wrap sm:justify-center justify-start gap-6 py-8 px-4 bg-gray-200 font-semibold text-black">
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="px-4 py-2 cursor-pointer transition-colors duration-300"
        >
          {item.label}
        </Link>
      ))}
    </Container>
  );
};

export default SubjectNav;
