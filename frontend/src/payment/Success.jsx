import React from "react";
import { Link } from "react-router-dom";

const SuccessModal = ({ onClose, qrData }) => {
  // Current date & time
  const dateTime = new Date().toLocaleString();

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-md flex items-center justify-center z-50">
      <div className="bg-green-200 rounded-2xl p-8 w-[90%] max-w-md text-center shadow-xl relative">

        {/* Close Button */}
        {onClose && (
          <button 
            onClick={onClose} 
            className="absolute top-3 right-3 text-green-800 text-xl font-bold"
          >
            ✕
          </button>
        )}

        {/* Success Icon */}
        <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-green-500 flex items-center justify-center">
          <span className="text-white text-4xl font-bold">✓</span>
        </div>

        {/* Success Title */}
        <h2 className="text-2xl font-bold text-green-700 mb-3">
          Payment Successful
        </h2>

        {/* QR Code (NEW) */}
        {qrData && (
          <img 
            src={qrData}
            alt="QR Code"
            className="w-40 h-40 mx-auto mb-4 rounded-lg shadow-lg bg-white p-2"
          />
        )}

        {/* Date & Time */}
        <p className="text-gray-700 mb-2">
          📅 Transaction Date & Time: <br />
          <span className="font-medium">{dateTime}</span>
        </p>

        {/* Thank You Section */}
        <div className="bg-white rounded-lg py-3 px-4 shadow-md mt-4">
          <p className="text-gray-600 mb-1">Thank You</p>
          <p className="text-sm text-green-700 font-medium">
            Your ticket for the event has been emailed.
          </p>
        </div>

        {/* Info Message */}
        <p className="text-xs text-green-800 font-semibold mt-4 leading-relaxed">
          🎉 Please check your email for the ticket and event details.
        </p>

        <Link to={"/generate"}>
          <button className="px-5 mt-2 py-1.5 rounded-full text-white cursor-pointer bg-green-950 hover:bg-[#1F3D25] font-medium">
            Home
          </button>
        </Link>
      </div>
    </div>
  );
};

export default SuccessModal;
