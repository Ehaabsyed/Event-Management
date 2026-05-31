import React from "react";
import { useNavigate } from "react-router-dom";

const PassAlreadyExists = ({ onClose,email }) => {
  const navigate = useNavigate();

  const handleClose = () => {
    navigate("/generate"); // redirect to form page
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-md flex items-center justify-center z-50">
      <div className="bg-yellow-100 p-6 rounded-2xl shadow-xl text-center w-[350px]">

        <h2 className="text-xl font-bold text-yellow-700 mb-2">
          Pass Already Generated ⚠️
        </h2>

        <p className="text-gray-700 mb-4">
          A pass has already been generated for <span className="text-red-500">{email}</span>
        </p>

        <p className="text-gray-600 text-sm mb-4">
          Please check your email or generate a pass using a different email.
        </p>

        <button
          onClick={handleClose}
          className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-lg shadow"
        >
          Close
        </button>

      </div>
    </div>
  );
};

export default PassAlreadyExists;
