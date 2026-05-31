import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Used() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    return (
      <div className="h-screen flex justify-center items-center bg-red-400">
        <h1 className="text-2xl font-bold text-white">
          No pass data found
        </h1>
      </div>
    );
  }

  const formatDateTime = (dateString) =>
    new Date(dateString).toLocaleString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

  return (
    <div className="h-screen w-full bg-red-400 flex justify-center items-center">
      <div className="bg-white p-10 rounded-lg shadow-lg w-2/5">
        <h1 className="text-4xl font-bold text-red-600 mb-6">
          Pass Already Used
        </h1>

        <h3 className="text-xl font-semibold mt-3">
          Name : {state.name}
        </h3>
        <h3 className="text-xl font-semibold mt-3">
          Email : {state.email}
        </h3>
        <h3 className="text-xl font-semibold mt-3">
          Ticket ID : {state.ticketId}
        </h3>
        <h3 className="text-xl font-semibold mt-3">
          Used At : {formatDateTime(state.usedAt)}
        </h3>

        <button
          onClick={() => navigate("/scan")}
          className="mt-8 ml-35 cursor-pointer px-8 py-3 bg-amber-400 rounded-xl text-xl font-semibold"
        >
          Scan Again
        </button>
      </div>
    </div>
  );
}

export default Used;
