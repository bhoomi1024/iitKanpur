import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="flex justify-between items-center px-8 py-4 shadow-md bg-white sticky top-0 z-50">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <img src="/logo1.png" alt="logo" className="h-10" />
      </div>

      {/* Desktop Menu with Divider */}
      <div className="hidden md:flex items-center gap-6 text-gray-700 font-medium">
        <ul className="flex items-center gap-6">
          <li className="relative group cursor-pointer">
            <span className="hover:text-orange-500">What we offer</span>
            <ul className="absolute left-0 hidden group-hover:block mt-2 bg-white shadow-lg p-4 rounded-md space-y-2 w-40">
              <li className="hover:text-orange-500">Programs</li>
              <li className="hover:text-orange-500">Facilities</li>
              <li className="hover:text-orange-500">Partners</li>
              <li className="hover:text-orange-500">Mentors</li>
              <li className="hover:text-orange-500">Co-founders</li>
              <li className="hover:text-orange-500">Patents</li>
            </ul>
          </li>
          <li className="hover:text-orange-500 cursor-pointer">Startups</li>
          <li className="hover:text-orange-500 cursor-pointer">Join Us</li>
          <li className="hover:text-orange-500 cursor-pointer">Updates</li>
        </ul>

        {/* Divider Line */}
        <div className="h-6 w-px bg-gray-300"></div>

        {/* Desktop CTA */}
        <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg">
          Incubate Now
        </button>
      </div>

      {/* Mobile Menu Toggle */}
      <button
        className="md:hidden text-2xl"
        onClick={() => setOpen(!open)}
      >
        {open ? <HiX /> : <HiMenuAlt3 />}
      </button>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute top-16 left-0 w-full bg-white shadow-lg md:hidden z-40"
          >
            <ul className="flex flex-col gap-4 p-6 text-gray-700 font-medium">
              <li>
                <details>
                  <summary className="cursor-pointer">What we offer</summary>
                  <ul className="ml-4 mt-2 space-y-2 text-sm">
                    <li>Programs</li>
                    <li>Facilities</li>
                    <li>Partners</li>
                    <li>Mentors</li>
                    <li>Co-founders</li>
                    <li>Patents</li>
                  </ul>
                </details>
              </li>
              <li>Startups</li>
              <li>Join Us</li>
              <li>Updates</li>
              <li>
                <button className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition">
                  Incubate Now
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
