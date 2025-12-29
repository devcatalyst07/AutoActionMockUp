import React, { useState } from "react";
import { Vehicle } from "../types";
import { X } from "lucide-react";

interface ShippingQuoteModalProps {
  vehicle: Vehicle;
  onClose: () => void;
}

interface ShippingData {
  id: string;
  vehicle: Vehicle;
  fromZip: string;
  toZip: string;
  fromAddress: string;
  toAddress: string;
  units: number;
  enclosedTrailer: boolean;
  inoperable: boolean;
  rate: number;
  miles: number;
  eta: number;
  date: string;
  status: string;
  pickedUp: string;
  scheduledPickup: string;
  scheduledDelivery: string;
  delivered: string;
}

const ShippingQuoteModal: React.FC<ShippingQuoteModalProps> = ({ vehicle, onClose }) => {
  const [fromZip, setFromZip] = useState("");
  const [toZip, setToZip] = useState("");
  const [fromAddress, setFromAddress] = useState("");
  const [toAddress, setToAddress] = useState("");
  const [units, setUnits] = useState("1");
  const [inoperable, setInoperable] = useState(false);
  const [enclosedTrailer, setEnclosedTrailer] = useState(false);
  const [rate, setRate] = useState(0);
  const [miles, setMiles] = useState(0);
  const [eta, setEta] = useState(0);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const validateZipCode = (zip: string) => {
    return /^\d{5}$/.test(zip);
  };

  const getCoordinatesFromZip = async (zipCode: string): Promise<{ lat: number; lon: number } | null> => {
    try {
      const response = await fetch(`https://api.zippopotam.us/us/${zipCode}`);
      if (!response.ok) return null;
      
      const data = await response.json();
      if (data.places && data.places.length > 0) {
        return {
          lat: parseFloat(data.places[0].latitude),
          lon: parseFloat(data.places[0].longitude)
        };
      }
      return null;
    } catch (error) {
      console.error("Error fetching ZIP coordinates:", error);
      return null;
    }
  };

  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 3959;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;
    return Math.round(distance);
  };

  const calculateShipping = async () => {
    if (!fromZip || !toZip || !units || !fromAddress || !toAddress) {
      setError("All fields are required!");
      return;
    }

    if (!validateZipCode(fromZip)) {
      setError("Please enter a valid 5-digit US ZIP code for 'From Zip'");
      return;
    }

    if (!validateZipCode(toZip)) {
      setError("Please enter a valid 5-digit US ZIP code for 'To Zip'");
      return;
    }

    const unitsNum = parseInt(units);
    if (isNaN(unitsNum) || unitsNum < 1 || unitsNum > 5) {
      setError("Units must be between 1 and 5");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const fromCoords = await getCoordinatesFromZip(fromZip);
      const toCoords = await getCoordinatesFromZip(toZip);

      if (!fromCoords) {
        setError("Invalid 'From Zip' code. Please check and try again.");
        setLoading(false);
        return;
      }

      if (!toCoords) {
        setError("Invalid 'To Zip' code. Please check and try again.");
        setLoading(false);
        return;
      }

      const calculatedMiles = calculateDistance(
        fromCoords.lat,
        fromCoords.lon,
        toCoords.lat,
        toCoords.lon
      );

      setMiles(calculatedMiles);

      let calculatedRate = calculatedMiles * 1.50 * unitsNum;
      
      if (enclosedTrailer) {
        calculatedRate += 15;
      }

      setRate(calculatedRate);

      let calculatedEta = 1;
      if (calculatedMiles > 500) {
        calculatedEta += Math.ceil((calculatedMiles - 500) / 500);
      }
      setEta(calculatedEta);

      setLoading(false);
    } catch (err) {
      setError("Error calculating shipping. Please try again.");
      setLoading(false);
    }
  };

  const handleStartShipping = () => {
    if (rate === 0 || miles === 0) {
      setError("Please get a quote first!");
      return;
    }

    const shippingData: ShippingData = {
      id: Date.now().toString(),
      vehicle,
      fromZip,
      toZip,
      fromAddress,
      toAddress,
      units: parseInt(units),
      enclosedTrailer,
      inoperable,
      rate,
      miles,
      eta,
      date: new Date().toLocaleDateString(),
      status: "Available for Pickup",
      pickedUp: "N/A",
      scheduledPickup: "N/A",
      scheduledDelivery: "N/A",
      delivered: "N/A"
    };

    const existingShipments = localStorage.getItem('shipments');
    const shipments = existingShipments ? JSON.parse(existingShipments) : [];
    shipments.push(shippingData);
    localStorage.setItem('shipments', JSON.stringify(shipments));

    onClose();
    window.location.reload();
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 relative shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Shipping</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={24} />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-lg mb-3">Shipping Information</h3>
            
            <div className="space-y-3">
              <div>
                <label className="block text-sm text-gray-600 mb-1">From Zip *</label>
                <input
                  type="text"
                  value={fromZip}
                  onChange={(e) => setFromZip(e.target.value.replace(/\D/g, '').slice(0, 5))}
                  placeholder="12345"
                  maxLength={5}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">From Address *</label>
                <input
                  type="text"
                  value={fromAddress}
                  onChange={(e) => setFromAddress(e.target.value)}
                  placeholder="123 Main St, City, State"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">To Zip *</label>
                <input
                  type="text"
                  value={toZip}
                  onChange={(e) => setToZip(e.target.value.replace(/\D/g, '').slice(0, 5))}
                  placeholder="67890"
                  maxLength={5}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">To Address *</label>
                <input
                  type="text"
                  value={toAddress}
                  onChange={(e) => setToAddress(e.target.value)}
                  placeholder="456 Oak Ave, City, State"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">Units *</label>
                <input
                  type="number"
                  value={units}
                  onChange={(e) => {
                    const val = parseInt(e.target.value);
                    if (val >= 1 && val <= 5) {
                      setUnits(e.target.value);
                    } else if (e.target.value === '') {
                      setUnits('');
                    }
                  }}
                  min="1"
                  max="5"
                  placeholder="1-5"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <p className="text-xs text-gray-500 mt-1">Maximum 5 units</p>
              </div>

              <div className="space-y-2">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={inoperable}
                    onChange={(e) => setInoperable(e.target.checked)}
                    className="w-4 h-4"
                  />
                  <span className="text-sm">Vehicle(s) is/are inoperable?</span>
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={enclosedTrailer}
                    onChange={(e) => setEnclosedTrailer(e.target.checked)}
                    className="w-4 h-4"
                  />
                  <span className="text-sm">Use an enclosed trailer? (+$15)</span>
                </label>
              </div>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded-lg text-sm">
              {error}
            </div>
          )}

          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition"
            >
              CANCEL
            </button>
            <button
              onClick={calculateShipping}
              disabled={loading}
              className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition font-semibold disabled:bg-gray-400"
            >
              {loading ? "CALCULATING..." : "GET QUOTE"}
            </button>
          </div>

          {rate > 0 && miles > 0 && (
            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <div className="flex justify-between">
                <span className="font-semibold">Rate:</span>
                <span className="text-green-600 font-bold">${rate.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">Miles:</span>
                <span>{miles} mi</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">ETA:</span>
                <span>{eta} day{eta > 1 ? 's' : ''}</span>
              </div>
              <div className="text-xs text-gray-600 mt-2 pt-2 border-t">
                <p>Base rate: ${(miles * 1.50 * parseInt(units)).toFixed(2)} ({miles} mi × $1.50 × {units} unit{parseInt(units) > 1 ? 's' : ''})</p>
                {enclosedTrailer && <p>Enclosed trailer: +$15.00</p>}
              </div>
            </div>
          )}

          {rate > 0 && miles > 0 && (
            <button
              onClick={handleStartShipping}
              className="w-full px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition font-semibold"
            >
              START SHIPPING ORDER
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShippingQuoteModal;