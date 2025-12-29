import React from "react";
import { Vehicle } from "../types";
import { Heart, MapPin } from "lucide-react";

interface VehicleCardProps {
  vehicle: Vehicle;
  onInquire: (vehicle: Vehicle) => void;
  onStartQuote?: (vehicle: Vehicle) => void;
}

const VehicleCard: React.FC<VehicleCardProps> = ({ vehicle, onInquire, onStartQuote }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:scale-105 border-4 border-gray-100">
      <div className="relative">
        <img src={vehicle.image} alt={vehicle.name} className="w-full h-48 object-cover" />
        {vehicle.badge && (
          <span className={`absolute top-4 left-4 ${vehicle.badge === 'SOLD' ? 'bg-red-600' : 'bg-yellow-500'} text-white px-3 py-1 rounded-full text-xs font-bold transform -rotate-12`}>
            {vehicle.badge}
          </span>
        )}
        <button className="absolute top-4 right-4 bg-white rounded-full p-2 hover:bg-gray-100 transition">
          <Heart className="w-5 h-5 text-gray-700" />
        </button>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-sm mb-2 text-gray-900 line-clamp-2">{vehicle.name}</h3>
        <p className="text-2xl font-black text-gray-900 mb-2">$ {vehicle.price.toLocaleString()}</p>
        <div className="flex items-center gap-2 text-xs text-gray-600 mb-2">
          <span>{vehicle.transmission}</span>
          <span>•</span>
          <span>{vehicle.condition}</span>
        </div>
        <div className="flex items-center gap-1 text-xs text-gray-500 mb-3">
          <MapPin size={12} />
          <span>{vehicle.location}</span>
        </div>
        <button onClick={() => onInquire(vehicle)} className="w-full bg-yellow-400 text-black py-2 rounded-lg font-bold hover:bg-yellow-500 transition text-sm mb-2">
          Inquire Now
        </button>
        {onStartQuote && (
          <button onClick={() => onStartQuote(vehicle)} className="w-full bg-green-500 text-white py-2 rounded-lg font-bold hover:bg-green-600 transition text-sm">
            Start a Quote
          </button>
        )}
      </div>
    </div>
  );
};

export default VehicleCard;