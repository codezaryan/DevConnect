import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";


function Login() {
  const navigate = useNavigate();
  // Initialize with empty strings to avoid "controlled/uncontrolled" warnings
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", { email, password });
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="flex flex-col items-center justify-center h-screen">
        <div className="flex flex-col gap-4 w-2xl p-6 shadow-xl rounded-xl border">
          <h2 className="text-4xl font-extrabold  p-2 text-center bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent">Login</h2>
          <label className="flex flex-col gap-2">
            <span className="font-semibold text-sm">Email Address</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter Email"
              className="border p-2 rounded-md focus:outline-blue-500"
              required
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="font-semibold text-sm">Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter Password"
              className="border p-2 rounded-md focus:outline-blue-500"
              required
            />
          </label>

          <button 
            type="submit" 
            className="mt-4 bg-red-500 text-white p-2 rounded-md font-bold hover:bg-red-600 transition-colors"
          >
            Login
          </button>
          <button onClick={()=>navigate('/signup')} type="button"> Don't have an account? Sign Up</button>
        </div>
      </form>
    </>
  );
}

export default Login;
