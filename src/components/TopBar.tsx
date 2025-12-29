import React from "react";
import { Phone, Facebook } from "lucide-react";

const TopBar: React.FC = () => {
  return (
    <div className="bg-black text-white py-2 px-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center text-xs sm:text-sm gap-2">
        <div className="flex items-center gap-4">
          <Phone size={14} />
          <span>CALL US: 0976-194-0673</span>
        </div>
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-blue-400 transition">
          <Facebook size={14} />
          <span>Facebook</span>   
        </a>
      </div>
    </div>
  );
};

export default TopBar;
