import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";
import { useContext } from "react";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import bg from "../assets/bg-event.jpg";
function Generate() {
  const {
    register,
    handleSubmit,
    isSubmitting,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();
  const { setUserData } = useContext(UserContext);

  const onSubmit = (data) => {
    // console.log(data);
    setUserData(data);
    navigate("/payment");
  };
  const handleGoogleLogin = (credentialResponse) => {
    console.log(credentialResponse);
    if (credentialResponse.credential) {
      const decoded = jwtDecode(credentialResponse.credential);
      console.log(decoded);
      setUserData({
        name: decoded.name,
        email: decoded.email,
      });

      navigate("/payment");
    }
  };
  return (
    <div className="h-screen flex flex-col relative justify-center items-center w-full bg-blue-600">
      <img src={bg} className="h-screen w-full top-0 left-0 absolute" alt="" />
      <div className="form md:h-2/3 h-2/4 md:w-100 w-80 z-10 rounded-lg border-none text-blue-600 addfont inset-0 bg-black/75">
        <form
          className="h-full font-semibold w-full flex justify-center flex-col items-center gap-5 "
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className="box md:w-4/5 gap-2 flex justify-start items-center">
            <label htmlFor="name" className="w-1/4 md:text-xl">
              Name
            </label>
            <input
              className="px-5 py-2 w-50 md:w-60 border-blue-600 border-2  rounded-2xl"
              {...register("name", { required: true })}
            />
          </div>
          <div className="box md:w-4/5  gap-2 flex justify-start items-center">
            <label htmlFor="name" className="w-1/4 md:text-xl">
              Email
            </label>
            <input
              className="px-5 py-2 w-50 md:w-60 border-blue-600 border-2  rounded-2xl"
              {...register("email", { required: true })}
            />
          </div>

          <div className="box md:w-4/5 gap-2 flex justify-start items-center">
            <label htmlFor="name" className="w-1/4 md:text-xl">
              Phone
            </label>
            <input
              className="px-5 py-2 w-50 md:w-60 border-blue-600 border-2  rounded-2xl"
              {...register("phone", {
                minLength: 10,
                maxLength: 10,
                required: true,
              })}
            />
          </div>
          {errors.email && <p className="text-red-500">Email is required.</p>}

          {errors.phone && (
            <p className="text-red-500">Please enter valid phone number.</p>
          )}
          <div className="google">
            <div className="flex justify-center bg-white/20 rounded-xl">
              <GoogleLogin
                onSuccess={(credentialResponse) =>
                  handleGoogleLogin(credentialResponse)
                }
                onError={() => console.log("Login Failed")}
              />
            </div>
          </div>

          <input
            className="py-2 px-6  md:px-10 hover:scale-105 transition ease-in-out duration-115 cursor-pointer hover:text-white bg-blue-600 text-black rounded-full font-medium"
            type="submit"
            value={isSubmitting ? "Generating..." : "Get Ticket"}
          />
        </form>
      </div>
      <h4 className="font-medium mt-10 z-10 inset-0 bg-black/70 text-xs text-center md:text-xl text-white addfont px-10 py-3">
        If you didn’t receive your event ticket in your email, please reach out
        to us at:{" "}
        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=testehaabsyed@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:text-blue-800 font-semibold"
        >
          testehaabsyed@gmail.com
        </a>
      </h4>
    </div>
  );
}

export default Generate;
