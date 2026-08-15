import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signup } from "../../services/api";
import { 
  Eye, EyeOff, Home, ArrowLeft, 
  User, Mail, Lock, Calendar, Users, Info, Code 
} from "lucide-react";

function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    age: "",
    gender: "",
    about: "",
    skills: ""
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  // Password strength indicator
  const getPasswordStrength = (password) => {
    if (!password) return 0;
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    return strength;
  };
  const passwordStrength = getPasswordStrength(formData.password);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email is invalid";
    if (!formData.password) newErrors.password = "Password is required";
    else if (formData.password.length < 6) newErrors.password = "Password must be at least 6 characters";
    if (!formData.about.trim()) newErrors.about = "About field is required";
    return newErrors;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Clear field error when user types
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});
    setApiError("");
    setLoading(true);
    try {
      await signup(formData);
      navigate("/login");
    } catch (err) {
      setApiError(err.response?.data || "Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-[var(--color-canvas)] py-10">
      <div className="card w-2xl shadow-2xl rounded-3xl p-8 border border-[var(--color-border)] relative bg-[var(--color-surface)]">
        
        {/* Back to Home Button */}
        <button 
          onClick={() => navigate('/home')} 
          className="absolute left-6 top-6 flex items-center gap-2 text-[var(--color-muted)] hover:text-[var(--color-signal)] transition-colors group"
        >
          <ArrowLeft size={20} className="group-hover:text-[var(--color-signal)]" />
          <span className="font-medium group-hover:text-[var(--color-signal)]">Back to Home</span>
        </button>

        <h2 className="text-4xl font-extrabold text-center mb-2 bg-gradient-to-r from-[var(--color-reject)] to-[var(--color-match)] bg-clip-text text-transparent">
          Create Account
        </h2>
        <p className="text-center text-[var(--color-muted)] mb-8 font-medium">Find your coding partner today</p>

        {apiError && (
          <div className="alert alert-error mb-4 text-sm bg-[var(--color-reject)]/20 text-[var(--color-reject)] border border-[var(--color-reject)]/30">
            {apiError}
          </div>
        )}

        <form onSubmit={handleSignup} className="space-y-5">
          {/* First & Last Name */}
          <div className="grid grid-cols-2 gap-4">
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-faint)]">
                <User size={18} />
              </span>
              <input 
                name="firstName" 
                type="text" 
                value={formData.firstName}
                onChange={handleChange} 
                placeholder="First Name" 
                className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-[var(--color-signal)] focus:border-transparent outline-none transition-all bg-[var(--color-canvas)] text-[var(--color-ink)] placeholder:text-[var(--color-faint)] ${
                  errors.firstName ? 'border-[var(--color-reject)] bg-[var(--color-reject)]/10' : 'border-[var(--color-border)]'
                }`}
                required 
              />
              {errors.firstName && (
                <p className="text-xs text-[var(--color-reject)] mt-1 ml-1">{errors.firstName}</p>
              )}
            </div>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-faint)]">
                <User size={18} />
              </span>
              <input 
                name="lastName" 
                type="text" 
                value={formData.lastName}
                onChange={handleChange} 
                placeholder="Last Name" 
                className="w-full pl-10 pr-4 py-3 border border-[var(--color-border)] rounded-xl focus:ring-2 focus:ring-[var(--color-signal)] focus:border-transparent outline-none transition-all bg-[var(--color-canvas)] text-[var(--color-ink)] placeholder:text-[var(--color-faint)]"
              />
            </div>
          </div>

          {/* Email */}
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

          {/* Password with strength meter */}
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-faint)]">
              <Lock size={18} />
            </span>
            <input
              name="password"
              type={showPassword ? "text" : "password"}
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
              className="absolute  right-3 top-1/2 -translate-y-1/2 text-[var(--color-faint)] hover:text-[var(--color-muted)] focus:outline-none"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
            {errors.password && (
              <p className="text-xs text-[var(--color-reject)] mt-1 ml-1">{errors.password}</p>
            )}
            {/* Password strength indicator */}
            {formData.password && (
              <div className="mt-2">
                <div className="flex gap-1 h-1">
                  {[1,2,3,4].map((level) => (
                    <div
                      key={level}
                      className={`flex-1 h-full rounded-full transition-all ${
                        passwordStrength >= level
                          ? level === 1 ? 'bg-[var(--color-reject)]' 
                          : level === 2 ? 'bg-[var(--color-match)]'
                          : level === 3 ? 'bg-[var(--color-match-dim)]'
                          : 'bg-[var(--color-merge)]'
                          : 'bg-[var(--color-border)]'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-xs text-[var(--color-muted)] mt-1">
                  {passwordStrength === 0 && "Very weak"}
                  {passwordStrength === 1 && "Weak"}
                  {passwordStrength === 2 && "Fair"}
                  {passwordStrength === 3 && "Good"}
                  {passwordStrength === 4 && "Strong"}
                </p>
              </div>
            )}
          </div>

          {/* Age & Gender */}
          <div className="grid grid-cols-2 gap-4">
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-faint)]">
                <Calendar size={18} />
              </span>
              <input 
                name="age" 
                type="number" 
                value={formData.age}
                onChange={handleChange} 
                placeholder="Age" 
                className="w-full pl-10 pr-4 py-3 border border-[var(--color-border)] rounded-xl focus:ring-2 focus:ring-[var(--color-signal)] focus:border-transparent outline-none transition-all bg-[var(--color-canvas)] text-[var(--color-ink)] placeholder:text-[var(--color-faint)]" 
              />
            </div>
            <div className="relative w-full">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-faint)]">
                <Users size={18} />
              </span>
             <select 
                name="gender" 
                onChange={handleChange} 
                className="border w-full pl-10 pr-4 py-3 border-[var(--color-border)] p-3 rounded-xl focus:ring-2 focus:ring-[var(--color-signal)] outline-none bg-[var(--color-canvas)] text-[var(--color-ink)]"
                defaultValue=""
              >
                <option value="" disabled className="text-[var(--color-muted)]">Select Gender</option>
                <option value="male" className="text-[var(--color-ink)]">male</option>
                <option value="female" className="text-[var(--color-ink)]">female</option>
                <option value="other" className="text-[var(--color-ink)]">other</option>
              </select>
            </div>
          </div>

          {/* About & Skills */}
          <div className="grid grid-cols-2 gap-4">
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-faint)]">
                <Info size={18} />
              </span>
              <input 
                name="about" 
                type="text" 
                value={formData.about}
                onChange={handleChange} 
                placeholder="About" 
                className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-[var(--color-signal)] focus:border-transparent outline-none transition-all bg-[var(--color-canvas)] text-[var(--color-ink)] placeholder:text-[var(--color-faint)] ${
                  errors.about ? 'border-[var(--color-reject)] bg-[var(--color-reject)]/10' : 'border-[var(--color-border)]'
                }`}
                required 
              />
              {errors.about && (
                <p className="text-xs text-[var(--color-reject)] mt-1 ml-1">{errors.about}</p>
              )}
            </div>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-faint)]">
                <Code size={18} />
              </span>
              <input 
                name="skills" 
                type="text" 
                value={formData.skills}
                onChange={handleChange} 
                placeholder="Skills (comma separated)" 
                className="w-full pl-10 pr-4 py-3 border border-[var(--color-border)] rounded-xl focus:ring-2 focus:ring-[var(--color-signal)] focus:border-transparent outline-none transition-all bg-[var(--color-canvas)] text-[var(--color-ink)] placeholder:text-[var(--color-faint)]" 
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-4 mt-4 bg-[var(--color-signal)] text-white font-bold rounded-xl text-lg hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <span className="loading loading-spinner loading-sm"></span>
                Creating Account...
              </>
            ) : (
              "Sign Up"
            )}
          </button>
          
          <div className="text-center">
            <button 
              type="button" 
              onClick={() => navigate('/login')} 
              className="text-[var(--color-signal)] hover:text-[var(--color-signal)] font-medium transition-colors"
            >
              Already have an account? Sign In
            </button>
          </div>
        </form>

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

export default Signup;