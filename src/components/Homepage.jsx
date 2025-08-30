// Hero.jsx
import { useNavigate } from "react-router-dom";

const Homepage = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-gradient-to-br from-[#1B4D47] via-[#1B4D47]/90 to-[#FFF4CC] px-6 min-h-screen flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
        Welcome to Customer Lending
      </h1>
      <p className="text-lg md:text-xl text-[#fff8dc] mb-8 max-w-xl">
        Manage your customers, track loans, and keep everything simple.
      </p>
      <div className="flex gap-4">
        <button
          onClick={() => navigate("/login")}
          className="bg-[#ffeaba] text-[#003631] px-6 py-3 rounded-2xl font-semibold shadow hover:bg-[#ffdf91] transition"
        >
          Login
        </button>
        <button
          onClick={() => navigate("/signup")}
          className="bg-[#003631] text-[#ffeaba] px-6 py-3 rounded-2xl font-semibold shadow hover:bg-[#004d45] transition"
        >
          Sign Up
        </button>
      </div>
    </div>
  );
};

export default Homepage;
