export interface Vehicle {
  _id: string;
  name: string;
  brand: string;
  year: number;
  price: number;
  mileage: string;
  transmission: string;
  fuelType: string;
  condition: string;
  image: string;
  available: boolean;
  featured?: boolean;
  badge?: string;
  location?: string;
}

export interface FormData {
  fullName: string;
  dateOfBirth: string;
  contactNumber: string;
  email: string;
  address: string;
  selectedVehicle: string;
  paymentType: string;
  budget: string;
  purchaseTimeline: string;
  idType: "drivers_license" | "passport" | "other";
  idFront: File | null;
  idBack: File | null;
  consent: boolean;
  message?: string; // optional message field
}

export interface ShippingData {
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