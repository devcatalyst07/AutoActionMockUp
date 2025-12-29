import React, { useState } from "react";
import { Car, Search, Heart, User, Menu, X } from "lucide-react";

interface NavbarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

export const menuItems = [
  { id: 'home', label: 'Home' },
  { id: 'about-us', label: 'About Us' },
  { id: 'contact-us', label: 'Contact Us' },
];

const Navbar: React.FC<NavbarProps> = ({ activeSection, setActiveSection, mobileMenuOpen, setMobileMenuOpen }) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Searching for:", searchQuery);
    // Here you can implement your search logic or redirect to a search page
    setSearchQuery(""); // Clear after search
    setSearchOpen(false); // Close search bar
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50 border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div onClick={() => setActiveSection('home')} className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition">
            <div className="bg-yellow-400 p-2 rounded-lg">
              <Car className="w-6 h-6 sm:w-8 sm:h-8 text-black" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-black">ACTION AUTO UTAH</h1>
              <p className="text-xs text-gray-600 hidden sm:block">Where All Quality Pre-Owned</p>
            </div>
          </div>

          <div className="hidden lg:flex gap-6 xl:gap-8">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`font-medium transition-colors text-sm xl:text-base ${activeSection === item.id ? 'text-yellow-500' : 'text-gray-700 hover:text-yellow-500'}`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            {/* Search Icon */}
            <div className="relative">
              <Search
                onClick={() => setSearchOpen(!searchOpen)}
                className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-500 cursor-pointer hover:text-yellow-600 transition"
              />
              {searchOpen && (
                <form
                  onSubmit={handleSearch}
                  className="absolute right-0 mt-2 w-64 sm:w-80 bg-white border rounded-lg shadow-lg flex items-center px-3 py-2 gap-2 z-50"
                >
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search vehicles..."
                    className="w-full outline-none text-gray-700"
                    required
                  />
                  <button type="submit" className="text-yellow-500 hover:text-yellow-600">
                    <Search size={20} />
                  </button>
                  <button type="button" onClick={() => setSearchOpen(false)} className="text-gray-400 hover:text-gray-600">
                    <X size={20} />
                  </button>
                </form>
              )}
            </div>

            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden text-gray-700">
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden pb-4">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => { setActiveSection(item.id); setMobileMenuOpen(false); }}
                className={`block w-full text-left py-3 px-4 font-medium transition-colors ${activeSection === item.id ? 'text-yellow-500 bg-yellow-50' : 'text-gray-700 hover:bg-gray-50'}`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
