"use client";

import Link from "next/link";
import { Ticket, Home, Search, User, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col">
      {/* Header/Navbar */}
      <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur border-b border-purple-500/20 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <Link
              href="/home"
              className="flex items-center space-x-2 hover:opacity-80 transition"
            >
              <Ticket className="w-8 h-8 text-purple-500" />
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent hidden sm:inline">
                TicketHub
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link
                href="/customer"
                className="flex items-center space-x-2 text-gray-300 hover:text-purple-400 transition"
              >
                <Home className="w-5 h-5" />
                <span>Home</span>
              </Link>
              <Link
                href="/customer/browse"
                className="flex items-center space-x-2 text-gray-300 hover:text-purple-400 transition"
              >
                <Search className="w-5 h-5" />
                <span>Browse Events</span>
              </Link>
              <Link
                href="/customer/my-bookings"
                className="flex items-center space-x-2 text-gray-300 hover:text-purple-400 transition"
              >
                <Ticket className="w-5 h-5" />
                <span>My Bookings</span>
              </Link>
              <Link
                href="/customer/profile"
                className="flex items-center space-x-2 text-gray-300 hover:text-purple-400 transition"
              >
                <User className="w-5 h-5" />
                <span>Profile</span>
              </Link>
              <button className="flex items-center space-x-2 text-gray-300 hover:text-red-400 transition">
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 hover:bg-slate-800 rounded-lg transition"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="md:hidden pb-4 space-y-2 border-t border-purple-500/20 pt-4">
              <Link
                href="/customer"
                className="flex items-center space-x-2 text-gray-300 hover:text-purple-400 transition py-2 px-2 rounded hover:bg-slate-800"
              >
                <Home className="w-5 h-5" />
                <span>Home</span>
              </Link>
              <Link
                href="/customer/browse"
                className="flex items-center space-x-2 text-gray-300 hover:text-purple-400 transition py-2 px-2 rounded hover:bg-slate-800"
              >
                <Search className="w-5 h-5" />
                <span>Browse Events</span>
              </Link>
              <Link
                href="/customer/my-bookings"
                className="flex items-center space-x-2 text-gray-300 hover:text-purple-400 transition py-2 px-2 rounded hover:bg-slate-800"
              >
                <Ticket className="w-5 h-5" />
                <span>My Bookings</span>
              </Link>
              <Link
                href="/customer/profile"
                className="flex items-center space-x-2 text-gray-300 hover:text-purple-400 transition py-2 px-2 rounded hover:bg-slate-800"
              >
                <User className="w-5 h-5" />
                <span>Profile</span>
              </Link>
              <button className="flex items-center space-x-2 text-gray-300 hover:text-red-400 transition py-2 px-2 rounded hover:bg-slate-800 w-full">
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">{children}</div>
      </main>

      {/* Footer */}
      <footer className="mt-auto bg-slate-900/50 backdrop-blur border-t border-purple-500/20 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-3">
                <Ticket className="w-6 h-6 text-purple-500" />
                <span className="text-lg font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  TicketHub
                </span>
              </div>
              <p className="text-gray-400 text-sm">
                Your gateway to unforgettable experiences.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <Link
                    href="/customer"
                    className="hover:text-purple-400 transition"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/customer/browse"
                    className="hover:text-purple-400 transition"
                  >
                    Browse Events
                  </Link>
                </li>
                <li>
                  <Link
                    href="/customer/my-bookings"
                    className="hover:text-purple-400 transition"
                  >
                    My Bookings
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-purple-400 transition">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-purple-400 transition">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-purple-400 transition">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-purple-400 transition">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-purple-400 transition">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-purple-400 transition">
                    Cookie Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-purple-500/20 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2024 TicketHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
