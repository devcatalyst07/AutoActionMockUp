import React, { useState } from "react";
import { sampleVehicles } from "../data/vehicles";
import VehicleCard from "../components/VehicleCard";
import Hero from "../components/Hero";
import VehicleInquiryModal from "../components/VehicleInquiryModal";
import ShippingQuoteModal from "../components/ShippingQuoteModal";
import ShipmentsSection from "../components/ShipmentsSection";
import { Vehicle } from "../types";

const Home: React.FC = () => {
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [selectedVehicleForQuote, setSelectedVehicleForQuote] = useState<Vehicle | null>(null);

  return (
    <>
      <Hero />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl sm:text-4xl font-black mb-8 sm:mb-12 text-center">Our Inventory</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {sampleVehicles.map(v => (
            <VehicleCard 
              key={v._id} 
              vehicle={v} 
              onInquire={setSelectedVehicle}
              onStartQuote={setSelectedVehicleForQuote}
            />
          ))}
        </div>
      </div>

      <ShipmentsSection />

      {selectedVehicle && <VehicleInquiryModal vehicle={selectedVehicle} onClose={() => setSelectedVehicle(null)} />}
      {selectedVehicleForQuote && <ShippingQuoteModal vehicle={selectedVehicleForQuote} onClose={() => setSelectedVehicleForQuote(null)} />}
    </>
  );
};

export default Home;