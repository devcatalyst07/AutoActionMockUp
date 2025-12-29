import React, { useState } from "react";
import { Vehicle, FormData } from "../types";
import { X } from "lucide-react";

interface Props {
  vehicle: Vehicle;
  onClose: () => void;
}

const VehicleInquiryModal: React.FC<Props> = ({ vehicle, onClose }) => {
  const [formStep, setFormStep] = useState(1);
  const [alertMessage, setAlertMessage] = useState("");
  const [showAlert, setShowAlert] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false); // ✅ track if alert is success

  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    dateOfBirth: "",
    contactNumber: "",
    email: "",
    address: "",
    selectedVehicle: vehicle.name,
    paymentType: "cash",
    budget: "",
    purchaseTimeline: "",
    idType: "drivers_license",
    idFront: null,
    idBack: null,
    consent: false,
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;

    if (type === "checkbox") {
      setFormData({ ...formData, [name]: (e.target as HTMLInputElement).checked });
    } else if (type === "file") {
      setFormData({
        ...formData,
        [name]: (e.target as HTMLInputElement).files?.[0] || null,
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const validateStep = () => {
    switch (formStep) {
      case 1:
        if (
          !formData.fullName ||
          !formData.dateOfBirth ||
          !formData.contactNumber ||
          !formData.email ||
          !formData.address
        ) {
          setAlertMessage("All personal information fields are required!");
          setIsSuccess(false);
          setShowAlert(true);
          return false;
        }

        const birthDate = new Date(formData.dateOfBirth);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) age--;
        if (age < 18) {
          setAlertMessage("You must be 18 years or older.");
          setIsSuccess(false);
          setShowAlert(true);
          return false;
        }
        break;

      case 2:
        if (!formData.budget || !formData.purchaseTimeline) {
          setAlertMessage("Please complete all payment details!");
          setIsSuccess(false);
          setShowAlert(true);
          return false;
        }
        break;

      case 3:
        if (!formData.idFront || !formData.idBack) {
          setAlertMessage("Both front and back of your ID are required!");
          setIsSuccess(false);
          setShowAlert(true);
          return false;
        }
        break;

      case 4:
        if (!formData.consent) {
          setAlertMessage("Consent is required to proceed!");
          setIsSuccess(false);
          setShowAlert(true);
          return false;
        }
        break;
    }

    setAlertMessage("");
    return true;
  };

  const handleNext = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (validateStep()) setFormStep((prev) => prev + 1);
  };

  const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (!validateStep()) return;

    setAlertMessage("✅ Inquiry submitted successfully!");
    setIsSuccess(true); // mark as success
    setShowAlert(true);
  };

  const renderStep = () => {
    switch (formStep) {
      case 1:
        return (
          <div className="space-y-4">
            <input
              name="fullName"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={handleChange}
              className="w-full px-4 py-3 border rounded-lg"
            />
            <p>Birth Date:</p>
            <input
              type="date"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleChange}
              className="w-full px-4 py-3 border rounded-lg"
            />
            <input
              name="contactNumber"
              placeholder="Contact Number"
              value={formData.contactNumber}
              onChange={handleChange}
              className="w-full px-4 py-3 border rounded-lg"
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 border rounded-lg"
            />
            <textarea
              name="address"
              placeholder="Address"
              value={formData.address}
              onChange={handleChange}
              className="w-full px-4 py-3 border rounded-lg"
            />
            <textarea
              name="message"
              placeholder="Message (Optional)"
              value={formData.message}
              onChange={handleChange}
              className="w-full px-4 py-3 border rounded-lg"
            />
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <select
              name="paymentType"
              value={formData.paymentType}
              onChange={handleChange}
              className="w-full px-4 py-3 border rounded-lg"
            >
              <option value="cash">Cash</option>
              <option value="financing">Financing</option>
              <option value="installment">Installment</option>
            </select>
            <input
              name="budget"
              placeholder="Budget"
              value={formData.budget}
              onChange={handleChange}
              className="w-full px-4 py-3 border rounded-lg"
            />
            <input
              name="purchaseTimeline"
              placeholder="Purchase Timeline"
              value={formData.purchaseTimeline}
              onChange={handleChange}
              className="w-full px-4 py-3 border rounded-lg"
            />
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <label>Upload Front of Government ID</label>
            <input className="ml-4" type="file" name="idFront" onChange={handleChange} /><br></br>
            <label>Upload Back of Government ID</label>
            <input className="ml-4" type="file" name="idBack" onChange={handleChange} />
          </div>
        );

      case 4:
        return (
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="consent"
              checked={formData.consent}
              onChange={handleChange}
            />
            I consent to the collection and processing of my data
          </label>
        );
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-6 relative shadow-2xl">
        {/* ALERT WITH OK BUTTON */}
        {showAlert && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/60 z-50">
            <div className="bg-white rounded-2xl p-6 w-full max-w-sm text-center shadow-2xl">
              <p className="text-lg font-semibold mb-4">{alertMessage}</p>
              <button
                onClick={() => {
                  setShowAlert(false);
                  if (isSuccess) {
                    // ✅ Only refresh if success
                    setTimeout(() => window.location.reload(), 500);
                  }
                }}
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                OK
              </button>
            </div>
          </div>
        )}

        <div className="flex justify-between mb-6">
          <h2 className="text-2xl font-black">Vehicle Inquiry</h2>
          <button onClick={onClose}>
            <X />
          </button>
        </div>

        {renderStep()}

        <div className="flex justify-between mt-8">
          {formStep > 1 && (
            <button
              onClick={() => setFormStep(formStep - 1)}
              className="px-6 py-3 border rounded-lg"
            >
              Previous
            </button>
          )}

          {formStep < 4 ? (
            <button
              onClick={handleNext}
              className="ml-auto px-6 py-3 bg-yellow-400 rounded-lg"
            >
              Next
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="ml-auto px-6 py-3 bg-green-600 text-white rounded-lg"
            >
              Submit
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default VehicleInquiryModal;
