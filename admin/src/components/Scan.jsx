import React, { useRef } from "react";
import { Scanner } from "@yudiel/react-qr-scanner";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Scan() {
  const navigate = useNavigate();
  const scannedRef = useRef(false); // 🔒 scan lock

  const verifyPass = (data) => {
    if (!data || data.length === 0) return;
    if (scannedRef.current) return;

    scannedRef.current = true; // lock after first scan

    const qrData = data[0].rawValue;

    axios
      .post("http://localhost:3000/api/user/verify-pass", { qrData })
      .then((response) => {
        if (response.data.success) {
          navigate("/valid", { state: response.data.pass });
        } else if (response.data.used) {
          navigate("/used", { state: response.data.pass });
          scannedRef.current = false; // unlock if already used
        } else {
          navigate("/invalid");
          scannedRef.current = false; // unlock if invalid
        }
      })
      .catch((error) => {
        console.error("Error verifying pass:", error);
        scannedRef.current = false; // unlock on error
      });
  };

  return (
    <div className="flex flex-col justify-center items-center h-screen w-full bg-amber-400">
      <div className="w-96 h-96 overflow-hidden rounded-lg bg-white shadow-lg">
        <Scanner
          onScan={verifyPass}
          onError={(error) => console.log(error?.message)}
        />
      </div>
    </div>
  );
}

export default Scan;
