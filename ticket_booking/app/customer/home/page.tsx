"use client";

import { useState } from "react";
import {
  Search,
  MapPin,
  Calendar,
  Users,
  Ticket,
  Star,
  ArrowRight,
  Clock,
  Shield,
  Gift,
} from "lucide-react";

export default function CustomerHomePage() {
  const [searchData, setSearchData] = useState({
    location: "",
    date: "",
    guests: 1,
  });

  const handleSearchChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setSearchData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Search data:", searchData);
    // Add navigation or API call here
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation Bar */}
      <nav className="fixed top-0 w-full bg-slate-900/95 backdrop-blur-sm border-b border-purple-500/20 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Ticket className="w-8 h-8 text-purple-500" />
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                TicketHub
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a
                href="#"
                className="text-gray-300 hover:text-purple-400 transition"
              >
                Events
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-purple-400 transition"
              >
                About
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-purple-400 transition"
              >
                Contact
              </a>
              <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition">
                Sign In
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-6 mb-12">
            <h1 className="text-5xl md:text-7xl font-bold text-white">
              Discover Your Next{" "}
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                Amazing Event
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Book tickets to concerts, theater shows, sports events, and more.
              Find the perfect experience for you.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-4xl mx-auto mb-16">
            <form
              onSubmit={handleSearch}
              className="bg-slate-800/50 backdrop-blur border border-purple-500/30 rounded-2xl p-6 shadow-2xl"
            >
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                {/* Location */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Location
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 w-5 h-5 text-purple-400" />
                    <input
                      type="text"
                      name="location"
                      placeholder="Enter city or venue"
                      value={searchData.location}
                      onChange={handleSearchChange}
                      className="w-full pl-10 pr-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50"
                    />
                  </div>
                </div>

                {/* Date */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Date
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 w-5 h-5 text-purple-400" />
                    <input
                      type="date"
                      name="date"
                      value={searchData.date}
                      onChange={handleSearchChange}
                      className="w-full pl-10 pr-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50"
                    />
                  </div>
                </div>

                {/* Guests */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Guests
                  </label>
                  <div className="relative">
                    <Users className="absolute left-3 top-3 w-5 h-5 text-purple-400" />
                    <select
                      name="guests"
                      value={searchData.guests}
                      onChange={handleSearchChange}
                      className="w-full pl-10 pr-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50"
                    >
                      {[1, 2, 3, 4, 5, 6].map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? "Guest" : "Guests"}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Search Button */}
                <div className="flex items-end">
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-2 px-4 rounded-lg transition flex items-center justify-center space-x-2"
                  >
                    <Search className="w-5 h-5" />
                    <span>Search</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Featured Events Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent to-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl font-bold text-white mb-2">
                Featured Events
              </h2>
              <p className="text-gray-400">Trending events this week</p>
            </div>
            <a
              href="#"
              className="flex items-center space-x-2 text-purple-400 hover:text-pink-400 transition"
            >
              <span>View All</span>
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Event Card 1 */}
            <EventCard
              title="Summer Music Festival"
              location="Central Park, NYC"
              date="June 15, 2024"
              price="$99"
              image="🎵"
              rating={4.8}
            />
            {/* Event Card 2 */}
            <EventCard
              title="Broadway: The Phantom"
              location="Times Square Theatre"
              date="June 20, 2024"
              price="$150"
              image="🎭"
              rating={4.9}
            />
            {/* Event Card 3 */}
            <EventCard
              title="Sports: NBA Finals"
              location="Crypto.com Arena"
              date="June 10, 2024"
              price="$200"
              image="🏀"
              rating={4.7}
            />
            {/* Event Card 4 */}
            <EventCard
              title="Tech Conference 2024"
              location="Convention Center"
              date="June 25, 2024"
              price="$49"
              image="💻"
              rating={4.6}
            />
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">
            Browse by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <CategoryCard icon="🎵" name="Music" />
            <CategoryCard icon="🎭" name="Theater" />
            <CategoryCard icon="🏀" name="Sports" />
            <CategoryCard icon="🎬" name="Cinema" />
            <CategoryCard icon="🎨" name="Arts" />
            <CategoryCard icon="🎪" name="Comedy" />
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-purple-900/20 to-transparent">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">
            Why Choose TicketHub
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Shield className="w-8 h-8 text-purple-400" />}
              title="Secure Booking"
              description="Your transactions are protected with industry-leading security. Book with confidence."
            />
            <FeatureCard
              icon={<Clock className="w-8 h-8 text-pink-400" />}
              title="Instant Confirmation"
              description="Get your tickets instantly delivered to your email. No waiting, no hassle."
            />
            <FeatureCard
              icon={<Gift className="w-8 h-8 text-purple-400" />}
              title="Exclusive Offers"
              description="Members get access to early bird tickets and special discounts on premium events."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Don&apos;t Miss Out on Great Events
          </h2>
          <p className="text-gray-300 mb-8">
            Create an account and get exclusive access to early bird tickets and
            special offers.
          </p>
          <button className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-lg transition">
            Create Account
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-purple-500/20 bg-slate-900/50 backdrop-blur py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">
                TicketHub
              </h3>
              <p className="text-gray-400 text-sm">
                Your gateway to unforgettable experiences.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-purple-400 transition">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-purple-400 transition">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-purple-400 transition">
                    Blog
                  </a>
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
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-purple-400 transition">
                    Terms
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-purple-400 transition">
                    Cookies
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

// Event Card Component
function EventCard({
  title,
  location,
  date,
  price,
  image,
  rating,
}: {
  title: string;
  location: string;
  date: string;
  price: string;
  image: string;
  rating: number;
}) {
  return (
    <div className="group bg-slate-800/50 hover:bg-slate-800 border border-slate-700 hover:border-purple-500/50 rounded-xl overflow-hidden transition duration-300 cursor-pointer">
      <div className="bg-gradient-to-br from-purple-500 to-pink-500 h-40 flex items-center justify-center text-6xl">
        {image}
      </div>
      <div className="p-4 space-y-3">
        <h3 className="font-bold text-white text-lg group-hover:text-purple-400 transition">
          {title}
        </h3>
        <div className="space-y-2 text-sm text-gray-400">
          <p className="flex items-center space-x-2">
            <MapPin className="w-4 h-4 text-purple-400" />
            <span>{location}</span>
          </p>
          <p className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-purple-400" />
            <span>{date}</span>
          </p>
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-slate-700">
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm text-white font-semibold">{rating}</span>
          </div>
          <span className="text-lg font-bold text-purple-400">{price}</span>
        </div>
      </div>
    </div>
  );
}

// Category Card Component
function CategoryCard({ icon, name }: { icon: string; name: string }) {
  return (
    <div className="group bg-slate-800/50 hover:bg-slate-800 border border-slate-700 hover:border-purple-500/50 rounded-lg p-6 text-center cursor-pointer transition duration-300">
      <div className="text-4xl mb-3 group-hover:scale-110 transition duration-300">
        {icon}
      </div>
      <p className="text-white font-semibold group-hover:text-purple-400 transition">
        {name}
      </p>
    </div>
  );
}

// Feature Card Component
function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-slate-800/50 border border-slate-700 hover:border-purple-500/50 rounded-xl p-8 transition duration-300">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </div>
  );
}
