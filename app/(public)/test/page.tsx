"use client"
import React from 'react'

const page = () => {
  console.log("Backend URL:", process.env.NEXT_PUBLIC_BASE_URL);
  console.log("Frontend URL:", process.env.NEXT_PUBLIC_BASE_FRONTEND_URL);

  return <div>Check console</div>;
}

export default page