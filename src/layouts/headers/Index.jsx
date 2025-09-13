// src/layouts/headers/Index.jsx

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTimes } from 'react-icons/fa'; // Added FaTimes for the mobile close icon

const logoUrl = "https://dummy-testing123.s3.ap-south-1.amazonaws.com/1757594437503-screenshot-2025-07-01-at-9.14.27a-am-m6LbrGO8q8u17rjK.avif";

// CHANGE 1: Create a single, unified array for navigation links.
// This is now the single source of truth for both desktop and mobile views.
const navLinks = [
  { title: 'Home', path: '/' },
  { title: 'About Us', path: '/about' },
  { title: 'Services', path: '/services' },
  { title: 'Contact Us', path: '/contact' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    // Throttle scroll handling and mark listener passive to improve scroll performance
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { 
    if (mobileOpen) {
      setMobileOpen(false); 
    }
  }, [location.pathname]);

  const DesktopNavLink = ({ to, children }) => (
    <NavLink to={to} className="relative group font-serif text-xl font-semibold text-brand-brown transition-colors duration-300 hover:text-brand-pink">
      <span className="relative z-10">{children}</span>
      <span className={`absolute bottom-[-4px] left-0 w-full h-[3px] bg-brand-pink transform origin-center transition-transform duration-300 ease-out group-hover:scale-x-100 ${location.pathname === to ? 'scale-x-100' : 'scale-x-0'}`}></span>
    </NavLink>
  );

  // Helper component to keep the mobile link styling consistent
  const MobileNavLink = ({ to, children }) => (
      <NavLink to={to} onClick={() => setMobileOpen(false)} className="block w-full text-left px-4 py-3 rounded-lg text-brand-brown font-bold hover:bg-brand-gold transition-colors duration-200">
          {children}
      </NavLink>
  );

  return (
    <header className="sticky top-0 z-50 bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ===== TOP TIER ===== */}
        <div className={`flex justify-between items-center transition-all duration-300 ${isScrolled ? 'py-1' : 'py-4'}`}>
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <Link to="/" className="flex items-center group">
              <motion.img 
                src={logoUrl} 
                alt="Fathima Clinic Logo" 
                className={`object-contain transition-all duration-300 ${isScrolled ? 'h-16' : 'h-20'}`}
                whileHover={{ scale: 1.1, rotateZ: -2 }}
                transition={{ type: 'spring', stiffness: 300 }}
              />
              <div className="ml-3">
                <h1 className="font-serif text-xl md:text-2xl font-bold text-brand-dark-brown">Fathima Skin & Hair Clinic</h1>
                <p className="text-sm text-gray-600">Expert Care • Trusted Results</p>
              </div>
            </Link>
          </motion.div>

          <div className="hidden md:flex items-center space-x-8">
            <motion.div whileHover={{ scale: 1.05 }} className="text-right">
              <div className="text-sm text-gray-600">Call Us</div>
              <a href="tel:+911234567890" className="text-md font-semibold text-brand-brown hover:text-brand-pink">+91 12345 67890</a>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} className="text-right">
              <div className="text-sm text-gray-600">Email Us</div>
              <a href="mailto:contact@fathimaclinic.com" className="text-md font-semibold text-brand-brown hover:text-brand-pink">contact@fathimaclinic.com</a>
            </motion.div>
          </div>
          
          <div className="md:hidden">
            <button type="button" className="p-2 rounded-md text-brand-brown" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <FaTimes className="text-2xl"/> : <span className="text-3xl">&#9776;</span>}
            </button>
          </div>
        </div>
        <hr className="hidden md:block"/>

        {/* ===== BOTTOM TIER ===== */}
        <div className="hidden md:flex justify-between items-center py-3">
          <nav className="flex items-center space-x-8">
            {/* CHANGE 2: The desktop navigation now maps over the single 'navLinks' array */}
            {navLinks.map(link => <DesktopNavLink key={link.path} to={link.path}>{link.title}</DesktopNavLink>)}
          </nav>
          
          <div className="flex items-center space-x-4">
            <div className="flex space-x-4">
                <motion.a whileHover={{ y: -3, rotate: -15, scale: 1.2 }} href="#" className="text-brand-brown text-xl hover:text-brand-pink transition-all duration-300"><FaFacebookF /></motion.a>
                <motion.a whileHover={{ y: -3, rotate: 15, scale: 1.2 }} href="#" className="text-brand-brown text-xl hover:text-brand-pink transition-all duration-300"><FaInstagram /></motion.a>
                <motion.a whileHover={{ y: -3, rotate: -15, scale: 1.2 }} href="#" className="text-brand-brown text-xl hover:text-brand-pink transition-all duration-300"><FaLinkedinIn /></motion.a>
            </div>
            <motion.a 
              href="tel:+910000000000"
              className="relative group flex justify-center items-center bg-brand-brown text-white w-36 h-12 rounded-full font-bold shadow-lg overflow-hidden transition-all duration-300 hover:bg-brand-brown-dark hover:shadow-xl hover:w-48"
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="absolute transition-transform duration-500 ease-in-out group-hover:-translate-y-8">Call Now</span>
              <span className="absolute transition-transform duration-500 ease-in-out translate-y-8 group-hover:translate-y-0">+91 12345 67890</span>
            </motion.a>
          </div>
        </div>
      </div>

      {/* ===== MOBILE MENU ===== */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav 
            initial={{ height: 0, opacity: 0 }} 
            animate={{ height: "auto", opacity: 1 }} 
            exit={{ height: 0, opacity: 0 }} 
            className="md:hidden bg-white shadow-inner absolute w-full"
          >
            <div className="p-4 space-y-2">
              {/* CHANGE 3: The mobile navigation now maps over the SAME 'navLinks' array */}
              {navLinks.map(link => <MobileNavLink key={link.path} to={link.path}>{link.title}</MobileNavLink>)}
              <hr className="my-3"/>
              <div className="flex justify-around items-center">
                 <a href="tel:+911234567890" className="text-brand-brown font-semibold">Call Us</a>
                 <a href="mailto:contact@fathimaclinic.com" className="text-brand-brown font-semibold">Email Us</a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}