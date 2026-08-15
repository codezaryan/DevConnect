import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login, getProfile } from '../../services/api';
import { Mail, Lock, Home, ArrowLeft, Eye, EyeOff } from 'lucide-react';

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    }
    return newErrors;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Clear field error when user types
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});
    setApiError('');
    setLoading(true);
    try {
      await login(formData.email, formData.password);
      // Fetch user profile after successful login
      const profileResponse = await getProfile();
      // Store user info in localStorage
      localStorage.setItem('user', JSON.stringify(profileResponse.data));
      navigate('/home');
    } catch (err) {
      setApiError(err.response?.data || err.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-[var(--color-canvas)] py-10">
      <div className="card w-96 shadow-2xl rounded-3xl p-8 border border-[var(--color-border)] relative bg-[var(--color-surface)]">
        
        {/* Back to Home Button */}
        <button 
          onClick={() => navigate('/home')} 
          className="absolute left-6 top-6 flex items-center gap-2 text-[var(--color-muted)] hover:text-[var(--color-signal)] transition-colors group"
        >
          <ArrowLeft size={20} className="group-hover:text-[var(--color-signal)]" />
          <span className="font-medium group-hover:text-[var(--color-signal)]">Back to Home</span>
        </button>

        <h2 className="text-3xl font-extrabold text-center mb-2 bg-gradient-to-r from-[var(--color-reject)] to-[var(--color-match)] bg-clip-text text-transparent mt-8">
          Welcome Back
        </h2>
        <p className="text-center text-[var(--color-muted)] mb-6 font-medium">Login to your account</p>

        {apiError && (
          <div className="alert alert-error mb-4 text-sm bg-[var(--color-reject)]/20 text-[var(--color-reject)] border border-[var(--color-reject)]/30">
            {apiError}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          {/* Email Field */}
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-faint)]">
              <Mail size={18} />
            </span>
            <input 
              name="email" 
              type="email" 
              value={formData.email}
              onChange={handleChange} 
              placeholder="Email Address" 
              className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-[var(--color-signal)] focus:border-transparent outline-none transition-all bg-[var(--color-canvas)] text-[var(--color-ink)] placeholder:text-[var(--color-faint)] ${
                errors.email ? 'border-[var(--color-reject)] bg-[var(--color-reject)]/10' : 'border-[var(--color-border)]'
              }`}
              required 
            />
            {errors.email && (
              <p className="text-xs text-[var(--color-reject)] mt-1 ml-1">{errors.email}</p>
            )}
          </div>

          {/* Password Field with Show/Hide */}
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-faint)]">
              <Lock size={18} />
            </span>
            <input
              name="password"
              type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              className={`w-full pl-10 pr-12 py-3 border rounded-xl focus:ring-2 focus:ring-[var(--color-signal)] focus:border-transparent outline-none transition-all bg-[var(--color-canvas)] text-[var(--color-ink)] placeholder:text-[var(--color-faint)] ${
                errors.password ? 'border-[var(--color-reject)] bg-[var(--color-reject)]/10' : 'border-[var(--color-border)]'
              }`}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-faint)] hover:text-[var(--color-muted)] focus:outline-none"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
            {errors.password && (
              <p className="text-xs text-[var(--color-reject)] mt-1 ml-1">{errors.password}</p>
            )}
          </div>

          {/* Forgot Password Link (optional) */}
          <div className="text-right">
            <button 
              type="button"
              onClick={() => navigate('/forgot-password')} 
              className="text-sm text-[var(--color-signal)] hover:text-[var(--color-signal)] hover:underline"
            >
              Forgot password?
            </button>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-3 mt-2 bg-[var(--color-signal)] text-white font-bold rounded-xl text-lg hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <span className="loading loading-spinner loading-sm"></span>
                Logging in...
              </>
            ) : (
              'Login'
            )}
          </button>
        </form>

        <button 
          onClick={() => navigate('/signup')} 
          className="w-full mt-4 text-[var(--color-signal)] hover:text-[var(--color-signal)] font-medium"
        >
          New here? Create an account
        </button>

        {/* Bottom Home Link */}
        <div className="mt-6 pt-4 border-t border-[var(--color-border)] text-center">
          <button 
            onClick={() => navigate('/home')} 
            className="inline-flex items-center gap-2 text-[var(--color-muted)] hover:text-[var(--color-signal)] transition-colors"
          >
            <Home size={18} />
            <span>Back to Homepage</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;