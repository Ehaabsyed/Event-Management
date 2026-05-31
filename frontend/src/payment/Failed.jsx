import React from "react";
import { useNavigate } from "react-router-dom";

const FailureModal = ({ onClose }) => {
  const navigate = useNavigate();

  const onclosechange = () => {
    navigate("/generate"); 
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-md flex items-center justify-center z-50">
      <div className="bg-red-100 p-6 rounded-2xl shadow-xl text-center w-[350px]">
        
        <h2 className="text-xl font-bold text-red-600 mb-2">
          Payment Failed ❌
        </h2>

        <p className="text-gray-700 mb-4">
          Your payment could not be processed for the event.
        </p>

        <p className="text-gray-600 text-sm mb-4">
          Please try again or choose another payment method.
        </p>

        <button
          onClick={onclosechange}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg shadow"
        >
          Close
        </button>

      </div>
    </div>
  );
};

export default FailureModal;
