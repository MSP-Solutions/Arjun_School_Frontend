// components/Footer.tsx

import React from 'react';
import Image from 'next/image';
import Container from './Container';

const Footer = () => {
  return (
    <div className='bg-primary'>
      <footer className=" text-white  relative">
      <Container className=" mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* School Info Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              {/* Placeholder for logo image; replace with actual logo URL */}
              <Image
                src="/logo.png" 
                alt=" School Logo"
                width={50}
                height={50}
                className="rounded-full"
              />
              <div>
                <h2 className="text-2xl font-bold">SCHOOL NAME</h2>
                <p className="text-sm">LEAD THE WORLD L.R.I WAY</p>
              </div>
            </div>
            <p className="text-sm">Celebrating the 38 years of Excellence since 1988 A.D.</p>
            <p className="text-sm">
              Kalanki -14, Kathmandu, Bagmati<br />
              Province, Nepal
            </p>
            <div className="space-y-1 text-sm">
              <p>info@lrishchool.edu.np</p>
              <p>plus2@lrishchool.edu.np</p>
              <p>feedback@lrishchool.edu.np</p>
            </div>
            <div className="space-y-1 text-sm">
              <p>School: +977-1-5970115</p>
              <p>College: +977-1-5218515</p>
            </div>
          </div>

          {/* Important Links Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Important Links</h3>
            <ul className="space-y-2 text-sm">
              <li>National Examinations Board</li>
              <li>Ministry of Education</li>
              <li>Department of Education</li>
              <li>Curriculum Development Centre</li>
              <li>Center for Education and Human Resource Development</li>
              <li>National Examinations Board</li>
              <li>E-Pustakalaya Learning</li>
            </ul>
          </div>

          {/* Quick Links Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>Latest News</li>
              <li>About LRI</li>
              <li>Academic Programs</li>
              <li>+2 Departments</li>
              <li>Our Facilities</li>
              <li>LRI Lifestyle</li>
              <li>Online Payments</li>
              <li>Online Sitemaps</li>
            </ul>
          </div>

          {/* Information Officer Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold mb-4">Information Officer/CAO</h3>
            <div className="flex flex-col items-start md:items-start">
              {/* Placeholder for officer image; replace with actual image URL */}
              <Image
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYv-qZFL7Svj6edQQ9FXORZnbsBb4080JFiQ&s" // Replace with actual photo path
                alt="Dipak Joshi"
                width={150}
                height={150}
                className="rounded mb-2"
              />
              <p className="text-sm">name - Chief Administrative Officer (CAO)</p>
              <p className="text-sm">email.edu.np</p>
              <p className="text-sm">+977-98XXXXXXXX</p>
            </div>
          </div>
        </div>
      </Container>

      {/* Bottom Bar */}
      <div className="bg-secondary sm:py-6 py-3 mt-8 relative">
        <div className="container mx-auto px-4 text-center text-white text-sm">
          © 2025 All Right Reserved By school name
        </div>
      </div>
    </footer>
    </div>
  );
};

export default Footer;