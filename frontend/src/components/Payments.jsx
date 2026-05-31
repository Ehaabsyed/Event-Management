import { useState, useContext } from "react";
import { FaCreditCard, FaGoogle } from "react-icons/fa";
import { MdAccountBalance } from "react-icons/md";
import axios from "axios";
import Loader from "../payment/Loader.jsx";
import Success from "../payment/Success.jsx";
import Failed from "../payment/Failed.jsx";
import { UserContext } from "../context/UserContext.jsx";
import PassAlreadyExists from "./PassAlreadyExists.jsx";

const Payments = () => {
  const { userData } = useContext(UserContext);

  const [card, setCard] = useState(true);
  const [upi, setUpi] = useState(false);
  const [bank, setBank] = useState(false);

  const [cardno, setCardno] = useState("");
  const [cvv, setCvv] = useState("");
  const [expiry, setExpiry] = useState("");
  const [upiid, setUpiid] = useState("");
  const [accountno, setAccountno] = useState("");
  const [ifsc, setIfsc] = useState("");
  const [name, setName] = useState("");

  const [loader, setLoader] = useState(false);
  const [success, setSuccess] = useState(false);
  const [failed, setFailed] = useState(false);
  const [exist, setexist] = useState(false);
  const [email, setemail] = useState("");
  const [qrdata, setqrdata] = useState("");

  const handleChange = (mode) => {
    setCard(mode === "card");
    setUpi(mode === "upi");
    setBank(mode === "bank");
  };

  const handlePayment = async () => {
    if (card && (!cardno || !expiry || !cvv)) {
      alert("Please enter valid card details");
      return;
    }
    if (upi && !upiid) {
      alert("Please enter valid UPI ID");
      return;
    }
    if (bank && (!accountno || !ifsc || !name)) {
      alert("Please enter valid bank details");
      return;
    }

    if (!window.confirm("Confirm Payment?")) return;

    setLoader(true);
    try {
      const response = await axios.post(
        "http://localhost:3000/api/user/generate",
        { userData }
      );

      if (response.data.exist) {
        setexist(true);
        setemail(response.data.email);
      } else if (response.data.success) {
        setSuccess(true);
        setqrdata(response.data.pass.qrCode);
      } else {
        setFailed(true);
      }
    } catch {
      setFailed(true);
    } finally {
      setLoader(false);
    }
  };

  return (
    <div className="min-h-screen w-full p-4 sm:p-6 md:p-10 flex justify-center items-start relative">
      {loader && <Loader />}
      {exist && (
        <PassAlreadyExists onClose={() => setexist(false)} email={email} />
      )}
      {success && <Success onClose={() => setSuccess(false)} qrData={qrdata} />}
      {failed && <Failed onClose={() => setFailed(false)} />}

      <div className="payment p-5 flex flex-col h-full w-full sm:w-4/5 md:w-3/5 shadow rounded-2xl">
        <h2 className="text-2xl font-semibold">Payment Method</h2>

        {/* Payment Method Buttons */}
        <div className="select flex flex-col sm:flex-row gap-4 sm:gap-10 mt-5">
          <div
            onClick={() => handleChange("card")}
            className={`cursor-pointer py-2 px-5 font-semibold text-xl gap-3 rounded-2xl flex justify-center items-center h-13 w-full sm:w-60 ${
              card ? "bg-green-900 text-white" : "bg-green-200"
            }`}
          >
            <FaCreditCard />
            <span>Card</span>
          </div>

          <div
            onClick={() => handleChange("upi")}
            className={`cursor-pointer py-2 px-5 font-semibold text-xl gap-3 rounded-2xl flex justify-center items-center h-13 w-full sm:w-60 ${
              upi ? "bg-green-900 text-white" : "bg-green-200"
            }`}
          >
            <FaGoogle />
            <span>Google Pay</span>
          </div>

          <div
            onClick={() => handleChange("bank")}
            className={`cursor-pointer py-2 px-5 font-semibold text-xl gap-3 rounded-2xl flex justify-center items-center h-13 w-full sm:w-60 ${
              bank ? "bg-green-900 text-white" : "bg-green-200"
            }`}
          >
            <MdAccountBalance />
            <span>Bank</span>
          </div>
        </div>

        {/* Input Fields */}
        <div className="switch mt-5 text-xl">
          {card && (
            <div>
              <p>Card Number</p>
              <input
                type="text"
                onChange={(e) => setCardno(e.target.value)}
                className="py-1 pl-5 rounded-md w-full sm:w-1/2 bg-[#cadfda]"
              />

              <div className="flex flex-col sm:flex-row mt-2 gap-4 sm:gap-10">
                <div>
                  <p>Expiry</p>
                  <input
                    type="text"
                    placeholder="MM/YY"
                    onChange={(e) => setExpiry(e.target.value)}
                    className="py-1 pl-5 rounded-md w-full sm:w-30 bg-[#cadfda]"
                  />
                </div>

                <div>
                  <p>CVC</p>
                  <input
                    type="text"
                    placeholder="CVC"
                    onChange={(e) => setCvv(e.target.value)}
                    className="py-1 pl-5 rounded-md w-full sm:w-30 bg-[#cadfda]"
                  />
                </div>
              </div>
            </div>
          )}

          {upi && (
            <div>
              <p>UPI ID</p>
              <input
                type="text"
                placeholder="example@upi"
                onChange={(e) => setUpiid(e.target.value)}
                className="py-1 pl-5 mt-2 rounded-md w-full sm:w-1/2 bg-[#cadfda]"
              />
            </div>
          )}

          {bank && (
            <div>
              <p>Account Number</p>
              <input
                type="text"
                onChange={(e) => setAccountno(e.target.value)}
                className="py-1 pl-5 rounded-md w-full sm:w-1/2 bg-[#cadfda]"
              />

              <p className="mt-3">IFSC Code</p>
              <input
                type="text"
                onChange={(e) => setIfsc(e.target.value)}
                className="py-1 pl-5 rounded-md w-full sm:w-1/2 bg-[#cadfda]"
              />

              <p className="mt-3">Beneficiary Name</p>
              <input
                type="text"
                onChange={(e) => setName(e.target.value)}
                className="py-1 pl-5 rounded-md w-full bg-[#cadfda]"
              />
            </div>
          )}
        </div>

        {/* Pay Button */}
        <div className="pay flex justify-center sm:justify-end mt-10">
          <button
            onClick={handlePayment}
            className="py-2.5 font-bold text-white bg-green-900 hover:bg-[#1F3D25] px-14 rounded-2xl"
          >
            Pay
          </button>
        </div>
      </div>
    </div>
  );
};

export default Payments;
