import { Metadata } from 'next'
import React from 'react'
import NewsComponent from './newsComponent'
export const metadata: Metadata = {
  title: "News | School",
  description: "Latest news and updates from Your Arjun Boarding School."
}
const page = () => {
  return (
    <div><NewsComponent /> </div>
  )
}

export default page