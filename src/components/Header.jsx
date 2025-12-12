import React from "react";

export default function Header() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-sm z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-3 px-6">

        {/* LOGO */}
        <div className="flex items-center gap-3">
          <img 
            src="src\assets\logo.png" 
            alt="Logo" 
            className="w-10 h-10"
          />
          <div className="flex flex-col leading-tight">
            <span className="text-blue-700 font-semibold text-lg">ruang</span>
            <span className="text-blue-700 font-semibold text-lg -mt-2">ekspresi</span>
          </div>
        </div>

        {/* MENU */}
        <ul className="flex items-center gap-10 text-gray-700 font-medium">
          <li><a href="#home" className="hover:text-blue-600">Home</a></li>
          <li><a href="#about" className="hover:text-blue-600">About</a></li>
          <li><a href="#program" className="hover:text-blue-600">Program</a></li>
          <li><a href="#project" className="hover:text-blue-600">Project</a></li>
          <li><a href="#testimonials" className="hover:text-blue-600">Testimonials</a></li>
          <li><a href="#contact" className="hover:text-blue-600">Contact</a></li>
        </ul>

      </div>
    </nav>
  );
}
