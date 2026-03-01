import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signup } from "../../services/api";

function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    age: "",
    gender: "male",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await signup(formData);
      navigate("/login");
    } catch (err) {
      setError(err.response?.data || "Signup failed");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-base-200 py-10">
      <div className="card w-2xl shadow-2xl rounded-3xl p-8 border border-gray-100">
        <h2 className="text-4xl font-extrabold text-center mb-2 bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent">
          Create Account
        </h2>
        <p className="text-center text-gray-500 mb-8 font-medium">Find your coding partner today</p>

        {error && (
          <div className="alert alert-error mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSignup} className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <label className="flex flex-col gap-1">
              <span className="text-sm font-bold text-gray-700 ml-1">First Name</span>
              <input name="firstName" type="text" onChange={handleChange} placeholder="Linus" className="input border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-pink-400 outline-none border" required />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-sm font-bold text-gray-700 ml-1">Last Name</span>
              <input name="lastName" type="text" onChange={handleChange} placeholder="Torvalds" className="input border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-pink-400 outline-none border" />
            </label>
          </div>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-bold text-gray-700 ml-1">Email ID</span>
            <input name="email" type="email" onChange={handleChange} placeholder="git@master.com" className="input border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-pink-400 outline-none border" required />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-bold text-gray-700 ml-1">Password</span>
            <input name="password" type="password" onChange={handleChange} placeholder="••••••••" className="input border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-pink-400 outline-none border" required />
          </label>

          <div className="grid grid-cols-2 gap-4">
            <label className="flex flex-col gap-1">
              <span className="text-sm font-bold text-gray-700 ml-1">Age</span>
              <input name="age" type="number" onChange={handleChange} placeholder="25" className="input border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-pink-400 outline-none border" />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-sm font-bold text-gray-700 ml-1">Gender</span>
              <select name="gender" onChange={handleChange} className="select border-gray-300 p-3 bg-gray-700 rounded-xl focus:ring-2 focus:ring-pink-400 outline-none border">
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </label>
          </div>

          <button type="submit" className="w-full py-4 mt-4 bg-blue-600 text-white font-bold rounded-xl text-lg hover:bg-blue-700 transition-colors">
            Sign Up
          </button>
          <button type="button" onClick={() => navigate('/login')} className="w-full">Back to Login</button>
        </form>
      </div>
    </div>
  );
}

export default Signup;

