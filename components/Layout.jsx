// components/Layout.jsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Layout({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  
  // Client-side only code
  useEffect(() => {
    // Check if user is logged in
    const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
    setIsLoggedIn(!!user);
    setCurrentUser(user);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setIsLoggedIn(false);
    setCurrentUser(null);
    window.location.href = '/';
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const isActivePath = (path) => {
    return pathname === path ? 'font-bold' : '';
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-red-600 text-white shadow-md">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <Link href="/">
              <div className="flex items-center cursor-pointer">
                <span className="font-bold text-2xl">Blood Link</span>
              </div>
            </Link>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-6">
              <Link href="/">
                <span className={`hover:text-red-200 ${isActivePath('/')}`}>Home</span>
              </Link>
              {isLoggedIn && (
                <Link href="/Dashboard">
                  <span className={`hover:text-red-200 ${isActivePath('/dashboard')}`}>Dashboard</span>
                </Link>
              )}
              <Link href="/Donors">
                <span className={`hover:text-red-200 ${isActivePath('/donors')}`}>Donor Details</span>
              </Link>
              <Link href="/Emergency">
                <span className={`hover:text-red-200 ${isActivePath('/emergency')}`}>Emergency Cases</span>
              </Link>
              <Link href="/About">
                <span className={`hover:text-red-200 ${isActivePath('/about')}`}>About & Contact</span>
              </Link>
            </nav>
            
            {/* User Authentication */}
            <div className="hidden md:flex items-center space-x-4">
              {isLoggedIn ? (
                <div className="flex items-center space-x-4">
                  <span>Hello, {currentUser?.name?.split(' ')[0]}</span>
                  <button 
                    onClick={handleLogout}
                    className="bg-white text-red-600 hover:bg-red-100 py-1 px-3 rounded"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex space-x-4">
                  <Link href="/Login">
                    <button className="bg-red-700 hover:bg-red-800 py-1 px-3 rounded">Login</button>
                  </Link>
                  <Link href="/Register">
                    <button className="bg-white text-red-600 hover:bg-red-100 py-1 px-3 rounded">Register</button>
                  </Link>
                </div>
              )}
            </div>
            
            {/* Mobile menu button */}
            <div className="md:hidden">
              <button onClick={toggleMobileMenu} className="focus:outline-none">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} 
                  />
                </svg>
              </button>
            </div>
          </div>
          
          {/* Mobile Navigation Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4">
              <Link href="/">
                <div className={`block py-2 ${isActivePath('/')}`}>Home</div>
              </Link>
              {isLoggedIn && (
                <Link href="/dashboard">
                  <div className={`block py-2 ${isActivePath('/Dashboard')}`}>Dashboard</div>
                </Link>
              )}
              <Link href="/donors">
                <div className={`block py-2 ${isActivePath('/Donors')}`}>Donor Details</div>
              </Link>
              <Link href="/emergency">
                <div className={`block py-2 ${isActivePath('/Emergency')}`}>Emergency Cases</div>
              </Link>
              <Link href="/about">
                <div className={`block py-2 ${isActivePath('/About')}`}>About & Contact</div>
              </Link>
              {isLoggedIn ? (
                <div className="flex items-center space-x-4">
                  <span>Hello, {currentUser?.name?.split(' ')[0]}</span>
                  <button 
                    onClick={handleLogout}
                    className="bg-white text-red-600 hover:bg-red-100 py-1 px-3 rounded"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex space-x-4">
                  <Link href="/login">
                    <button className="bg-red-700 hover:bg-red-800 py-1 px-3 rounded">Login</button>
                  </Link>
                  <Link href="/register">
                    <button className="bg-white text-red-600 hover:bg-red-100 py-1 px-3 rounded">Register</button>
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
      <footer className="bg-red-600 text-white py-4 mt-8">
        <div className="max-w-6xl mx-auto text-center">
          <p>&copy; {new Date().getFullYear()} Blood Link. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}