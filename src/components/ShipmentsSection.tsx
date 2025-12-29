import React, { useState, useEffect } from "react";
import { Truck, MapPin, Download } from "lucide-react";
import { Vehicle } from "../types";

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

const ShipmentsSection: React.FC = () => {
  const [shipments, setShipments] = useState<ShippingData[]>([]);
  const [jsPDFLoaded, setJsPDFLoaded] = useState(false);

  useEffect(() => {
    // Load jsPDF from CDN
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
    script.onload = () => setJsPDFLoaded(true);
    document.head.appendChild(script);

    const stored = localStorage.getItem('shipments');
    if (stored) {
      setShipments(JSON.parse(stored));
    }
  }, []);

  const handleUpdate = (updated: ShippingData) => {
    const updatedShipments = shipments.map(s => s.id === updated.id ? updated : s);
    setShipments(updatedShipments);
    localStorage.setItem('shipments', JSON.stringify(updatedShipments));
  };

  const downloadPDF = (shipment: ShippingData) => {
    if (!jsPDFLoaded || !(window as any).jspdf) {
      alert('PDF library is loading, please try again in a moment.');
      return;
    }

    const { jsPDF } = (window as any).jspdf;
    const doc = new jsPDF();
    
    // Colors
    const primaryColor = [34, 197, 94]; // Green
    const secondaryColor = [250, 204, 21]; // Yellow
    const darkGray = [55, 65, 81];
    const lightGray = [156, 163, 175];

    // Header with company branding
    doc.setFillColor(...primaryColor);
    doc.rect(0, 0, 210, 40, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(28);
    doc.setFont(undefined, 'bold');
    doc.text('SHIPPING RECEIPT', 105, 20, { align: 'center' });
    
    doc.setFontSize(12);
    doc.setFont(undefined, 'normal');
    doc.text('Transportation by ACTION AUTO UTAH', 105, 30, { align: 'center' });

    // Receipt number and date box
    doc.setFillColor(245, 245, 245);
    doc.rect(10, 45, 190, 20, 'F');
    doc.setTextColor(...darkGray);
    doc.setFontSize(10);
    doc.text(`Receipt #: ${shipment.id}`, 15, 52);
    doc.text(`Date Issued: ${new Date().toLocaleDateString()}`, 15, 60);
    doc.setFont(undefined, 'bold');
    doc.text(`Status: ${shipment.status}`, 140, 56, { align: 'right' });

    let yPos = 75;

    // Vehicle Information Section
    doc.setFillColor(...secondaryColor);
    doc.rect(10, yPos, 190, 8, 'F');
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(12);
    doc.setFont(undefined, 'bold');
    doc.text('VEHICLE INFORMATION', 15, yPos + 5.5);
    
    yPos += 15;
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    doc.text(`Name: ${shipment.vehicle.name}`, 15, yPos);
    yPos += 7;
    doc.text(`VIN: ${shipment.vehicle._id}`, 15, yPos);
    doc.text(`Stock#: ${shipment.vehicle._id.substring(0, 6).toUpperCase()}`, 110, yPos);
    yPos += 7;
    doc.text(`Brand: ${shipment.vehicle.brand}`, 15, yPos);
    doc.text(`Year: ${shipment.vehicle.year}`, 110, yPos);
    yPos += 7;
    doc.text(`Condition: ${shipment.vehicle.condition}`, 15, yPos);
    doc.text(`Transmission: ${shipment.vehicle.transmission}`, 110, yPos);

    yPos += 15;

    // Shipping Details Section
    doc.setFillColor(...secondaryColor);
    doc.rect(10, yPos, 190, 8, 'F');
    doc.setFont(undefined, 'bold');
    doc.text('SHIPPING DETAILS', 15, yPos + 5.5);
    
    yPos += 15;
    doc.setFont(undefined, 'bold');
    doc.text('FROM:', 15, yPos);
    doc.setFont(undefined, 'normal');
    yPos += 7;
    doc.text(shipment.fromAddress, 15, yPos);
    yPos += 7;
    doc.text(`ZIP: ${shipment.fromZip}`, 15, yPos);
    
    yPos += 10;
    doc.setFont(undefined, 'bold');
    doc.text('TO:', 15, yPos);
    doc.setFont(undefined, 'normal');
    yPos += 7;
    doc.text(shipment.toAddress, 15, yPos);
    yPos += 7;
    doc.text(`ZIP: ${shipment.toZip}`, 15, yPos);

    yPos += 10;
    doc.text(`Distance: ${shipment.miles} miles`, 15, yPos);
    doc.text(`Units: ${shipment.units}`, 110, yPos);
    yPos += 7;
    doc.text(`Enclosed Trailer: ${shipment.enclosedTrailer ? 'Yes (+$15.00)' : 'No'}`, 15, yPos);
    doc.text(`Inoperable: ${shipment.inoperable ? 'Yes' : 'No'}`, 110, yPos);

    yPos += 15;

    // Cost Breakdown Section
    doc.setFillColor(...secondaryColor);
    doc.rect(10, yPos, 190, 8, 'F');
    doc.setFont(undefined, 'bold');
    doc.text('COST BREAKDOWN', 15, yPos + 5.5);
    
    yPos += 15;
    doc.setFont(undefined, 'normal');
    const baseRate = shipment.miles * 1.50 * shipment.units;
    doc.text(`Base Rate: $${baseRate.toFixed(2)}`, 15, yPos);
    doc.setTextColor(...lightGray);
    doc.setFontSize(9);
    doc.text(`(${shipment.miles} mi × $1.50 × ${shipment.units} unit${shipment.units > 1 ? 's' : ''})`, 15, yPos + 5);
    
    yPos += 12;
    doc.setFontSize(10);
    doc.setTextColor(...darkGray);
    if (shipment.enclosedTrailer) {
      doc.text('Enclosed Trailer Fee: +$15.00', 15, yPos);
      yPos += 7;
    }
    
    // Total with highlight
    doc.setFillColor(240, 253, 244);
    doc.rect(10, yPos - 3, 190, 10, 'F');
    doc.setFont(undefined, 'bold');
    doc.setFontSize(14);
    doc.setTextColor(...primaryColor);
    doc.text(`TOTAL RATE: $${shipment.rate.toFixed(2)}`, 15, yPos + 4);
    
    yPos += 15;

    // Timeline Section
    doc.setFillColor(...secondaryColor);
    doc.rect(10, yPos, 190, 8, 'F');
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(12);
    doc.setFont(undefined, 'bold');
    doc.text('TIMELINE & STATUS', 15, yPos + 5.5);
    
    yPos += 15;
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    doc.text(`Estimated Time: ${shipment.eta} day${shipment.eta > 1 ? 's' : ''}`, 15, yPos);
    yPos += 7;
    doc.text(`Date Added: ${shipment.date}`, 15, yPos);
    yPos += 7;
    doc.text(`Picked up: ${shipment.pickedUp}`, 15, yPos);
    yPos += 7;
    doc.text(`Scheduled Pickup: ${shipment.scheduledPickup}`, 15, yPos);
    yPos += 7;
    doc.text(`Scheduled Delivery: ${shipment.scheduledDelivery}`, 15, yPos);
    yPos += 7;
    doc.text(`Delivered: ${shipment.delivered}`, 15, yPos);

    // Footer
    doc.setDrawColor(...lightGray);
    doc.line(10, 280, 200, 280);
    doc.setTextColor(...lightGray);
    doc.setFontSize(8);
    doc.text('ALL CARS PH - Where All Quality Pre-Owned', 105, 285, { align: 'center' });
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 105, 290, { align: 'center' });

    // Save the PDF
    doc.save(`Shipping_Receipt_${shipment.vehicle._id}_${shipment.id}.pdf`);
  };

  if (shipments.length === 0) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-gray-50">
      <div className="flex items-center gap-3 mb-6">
        <Truck className="text-green-600" size={32} />
        <h2 className="text-3xl font-black">Shipping Transportation Information</h2>
      </div>
      
      <div className="space-y-4">
        {shipments.map(shipment => (
          <ShipmentCard 
            key={shipment.id} 
            shipment={shipment} 
            onUpdate={handleUpdate}
            onDownload={downloadPDF}
          />
        ))}
      </div>
    </div>
  );
};

interface ShipmentCardProps {
  shipment: ShippingData;
  onUpdate: (updated: ShippingData) => void;
  onDownload: (shipment: ShippingData) => void;
}

const ShipmentCard: React.FC<ShipmentCardProps> = ({ shipment, onUpdate, onDownload }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedShipment, setEditedShipment] = useState(shipment);

  const handleSave = () => {
    onUpdate(editedShipment);
    setIsEditing(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition border">
      <div className="flex flex-col md:flex-row">
        <div className="md:w-1/3">
          <img src={shipment.vehicle.image} alt={shipment.vehicle.name} className="w-full h-48 md:h-full object-cover" />
        </div>
        <div className="md:w-2/3 p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">{shipment.vehicle.name}</h3>
              <p className="text-sm text-gray-600">VIN: {shipment.vehicle._id}</p>
              <p className="text-sm text-gray-600">Stock#: {shipment.vehicle._id.substring(0, 6).toUpperCase()}</p>
              <p className="text-sm text-gray-600">90-Day Trend: ${shipment.rate.toFixed(2)}</p>
            </div>
            <div className="flex gap-2 flex-wrap">
              {isEditing ? (
                <select
                  value={editedShipment.status}
                  onChange={(e) => setEditedShipment({...editedShipment, status: e.target.value})}
                  className="bg-yellow-400 text-black px-3 py-1 rounded-full text-xs font-semibold"
                >
                  <option value="Available for Pickup">Available for Pickup</option>
                  <option value="Cancelled">Cancelled</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Dispatched">Dispatched</option>
                  <option value="In-Route">In-Route</option>
                </select>
              ) : (
                <span className="bg-yellow-400 text-black px-3 py-1 rounded-full text-xs font-semibold">
                  {shipment.status}
                </span>
              )}
              <button
                onClick={() => onDownload(shipment)}
                className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-semibold hover:bg-blue-600 flex items-center gap-1"
              >
                <Download size={14} />
                PDF
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-xs text-gray-500 mb-1">Price</p>
              <p className="font-semibold">${shipment.rate.toFixed(2)}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Date Added</p>
              <p className="font-semibold">{shipment.date}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Status</p>
              <p className="font-semibold text-green-600">Front Line Ready</p>
            </div>
          </div>

          <div className="bg-gray-50 p-3 rounded-lg space-y-2">
            <h4 className="font-semibold text-sm mb-2">SHIPMENTS</h4>
            <div className="flex items-center justify-between text-sm mb-2">
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-gray-500" />
                <span>{shipment.fromAddress} to {shipment.toAddress}</span>
              </div>
            </div>
            
            <div className="space-y-1 text-xs">
              <div className="flex gap-2 items-center">
                <span className="text-gray-600 w-32">Requested Pickup:</span>
                <span>{shipment.date}</span>
              </div>
              
              <div className="flex gap-2 items-center">
                <span className="text-gray-600 w-32">Picked up:</span>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedShipment.pickedUp}
                    onChange={(e) => setEditedShipment({...editedShipment, pickedUp: e.target.value})}
                    className="border rounded px-2 py-1 text-xs flex-1"
                  />
                ) : (
                  <span>{shipment.pickedUp}</span>
                )}
              </div>

              <div className="flex gap-2 items-center">
                <span className="text-gray-600 w-32">Scheduled Pickup:</span>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedShipment.scheduledPickup}
                    onChange={(e) => setEditedShipment({...editedShipment, scheduledPickup: e.target.value})}
                    className="border rounded px-2 py-1 text-xs flex-1"
                  />
                ) : (
                  <span>{shipment.scheduledPickup}</span>
                )}
              </div>

              <div className="flex gap-2 items-center">
                <span className="text-gray-600 w-32">Scheduled Delivery:</span>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedShipment.scheduledDelivery}
                    onChange={(e) => setEditedShipment({...editedShipment, scheduledDelivery: e.target.value})}
                    className="border rounded px-2 py-1 text-xs flex-1"
                  />
                ) : (
                  <span>{shipment.scheduledDelivery}</span>
                )}
              </div>

              <div className="flex gap-2 items-center">
                <span className="text-gray-600 w-32">Delivered:</span>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedShipment.delivered}
                    onChange={(e) => setEditedShipment({...editedShipment, delivered: e.target.value})}
                    className="border rounded px-2 py-1 text-xs flex-1"
                  />
                ) : (
                  <span>{shipment.delivered}</span>
                )}
              </div>
            </div>

            {shipment.enclosedTrailer && (
              <div className="flex items-center gap-2 text-sm mt-2">
                <Truck size={16} className="text-blue-600" />
                <span className="text-blue-600 font-semibold">Enclosed Trailer</span>
              </div>
            )}

            <div className="mt-3 pt-3 border-t">
              {isEditing ? (
                <div className="flex gap-2">
                  <button
                    onClick={handleSave}
                    className="px-4 py-2 bg-green-500 text-white rounded-lg text-sm font-semibold hover:bg-green-600"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => {
                      setEditedShipment(shipment);
                      setIsEditing(false);
                    }}
                    className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg text-sm font-semibold hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setIsEditing(true)}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-semibold hover:bg-blue-600"
                >
                  Edit Details
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShipmentsSection;