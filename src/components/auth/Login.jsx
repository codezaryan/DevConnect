import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../../services/api';

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(formData.email, formData.password);
      navigate('/home');
    } catch (err) {
      setError(err.response?.data || 'Login failed');
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-base-200 py-10">
      <div className="card w-96 shadow-2xl rounded-3xl p-8 border border-gray-100">
        <h2 className="text-3xl font-extrabold text-center mb-6 bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent">
          Login
        </h2>

        {error && (
          <div className="alert alert-error mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <label className="flex flex-col gap-1">
            <span className="text-sm font-bold text-gray-700 ml-1">Email</span>
            <input 
              name="email" 
              type="email" 
              onChange={handleChange} 
              placeholder="Enter your email" 
              className="input border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-pink-400 outline-none border" 
              required 
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-bold text-gray-700 ml-1">Password</span>
            <input 
              name="password" 
              type="password" 
              onChange={handleChange} 
              placeholder="Enter your password" 
              className="input border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-pink-400 outline-none border" 
              required 
            />
          </label>

          <button type="submit" className="w-full py-3 mt-4 bg-blue-600 text-white font-bold rounded-xl text-lg hover:bg-blue-700 transition-colors">
            Login
          </button>
        </form>

        <button 
          onClick={() => navigate('/signup')} 
          className="w-full mt-4 text-gray-500 hover:text-gray-700"
        >
          New here? Sign up
        </button>
      </div>
    </div>
  );
}

export default Login;

