import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

function Valid() {
  const navigate = useNavigate();
  const { state } = useLocation();

  // safety check (refresh / direct access)
  if (!state) {
    return (
      <div className="h-screen flex justify-center items-center bg-red-400">
        <h1 className="text-2xl font-bold text-white">No pass data found</h1>
      </div>
    );
  }

  const { name, email, ticketId, eventName, city, eventDate, usedAt } = state;
  const formatDate = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  const formatDateTime = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <div className="h-screen w-full bg-green-400 flex py-12 justify-center items-center">
      <div className="box w-2/5 h-full bg-white p-10 flex flex-col rounded-lg shadow-lg">
        <h1 className="text-4xl font-bold text-black mb-6">
          Pass Validated Successfully!
        </h1>

        <h3 className="text-xl font-semibold mt-3">Name : {name}</h3>
        <h3 className="text-xl font-semibold mt-3">Email : {email}</h3>
        <h3 className="text-xl font-semibold mt-3">Ticket ID : {ticketId}</h3>
        <h3 className="text-xl font-semibold mt-3">Event : {eventName}</h3>
        <h3 className="text-xl font-semibold mt-3">City : {city}</h3>
        <h3 className="text-xl font-semibold mt-3">
          Date : {formatDate(eventDate)}
        </h3>

        <h3 className="text-xl font-semibold mt-3">
          Entered At : {formatDateTime(usedAt)}
        </h3>

        <button
          onClick={() => navigate("/scan")}
          className="px-10 py-3 cursor-pointer bg-amber-400 rounded-2xl text-xl font-semibold mt-10 self-center"
        >
          Scan Again
        </button>
      </div>
    </div>
  );
}

export default Valid;
