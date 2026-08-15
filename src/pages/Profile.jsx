import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProfile, updateProfile, logout } from '../services/api';
import { Camera, Mail, Phone, MapPin, Briefcase, GraduationCap, Heart, Sparkles, LogOut } from 'lucide-react';

export default function Profile() {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    try {
      setLoading(true);
      const response = await getProfile();
      const userData = response.data;
      setUser(userData);
      setFormData(userData);
      localStorage.setItem('user', JSON.stringify(userData));
    } catch (err) {
      setError(err.response?.data || err.message || 'Failed to load profile');
      // If not authenticated, redirect to login
      if (err.response?.status === 400 || err.response?.status === 401) {
        localStorage.removeItem('user');
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      localStorage.removeItem('user');
      navigate('/login');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      const response = await updateProfile(formData);
      const updatedUser = response.data.data;
      setUser(updatedUser);
      setFormData(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setIsEditing(false);
    } catch (err) {
      setError(err.response?.data || err.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData(user);
    setIsEditing(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--color-signal)]"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[400px]">
        <div className="alert alert-error mb-4 bg-[var(--color-reject)]/20 text-[var(--color-reject)] border border-[var(--color-reject)]/30">{error}</div>
        <button 
          onClick={fetchUserProfile}
          className="btn btn-primary"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Profile Header Card */}
      <div className="relative bg-[var(--color-surface)] rounded-3xl overflow-hidden mb-6">
        {/* Cover Image */}
        <div className="h-32 bg-gradient-to-r from-[var(--color-signal)] to-[var(--color-match)]"></div>
        
        {/* Profile Image */}
        <div className="absolute -bottom-16 left-6">
          <div className="relative">
            {user.photoUrl ? (
              <img 
                src={user.photoUrl} 
                alt={user.firstName} 
                className="w-32 h-32 rounded-full border-4 border-[var(--color-surface)] object-cover"
              />
            ) : (
              <div className="w-32 h-32 rounded-full border-4 border-[var(--color-surface)] bg-[var(--color-signal)] flex items-center justify-center text-white text-4xl font-bold">
                {user.firstName?.[0] || 'U'}
              </div>
            )}
            <button className="absolute bottom-0 right-0 p-2 bg-[var(--color-surface)] rounded-full text-[var(--color-signal)] hover:opacity-80 transition-colors">
              <Camera size={18} />
            </button>
          </div>
        </div>

        {/* Edit/Save Buttons */}
        <div className="absolute top-4 right-4 flex gap-2">
          {isEditing ? (
            <>
              <button 
                onClick={handleCancel}
                className="px-4 py-2 bg-[var(--color-surface-hover)] text-[var(--color-ink)] rounded-lg hover:bg-[var(--color-border)] transition-colors"
                disabled={loading}
              >
                Cancel
              </button>
              <button 
                onClick={handleSave}
                className="px-4 py-2 bg-[var(--color-signal)] text-white rounded-lg hover:opacity-90 transition-all disabled:opacity-50"
                disabled={loading}
              >
                {loading ? 'Saving...' : 'Save'}
              </button>
            </>
          ) : (
            <>
              <button 
                onClick={handleLogout}
                className="px-4 py-2 bg-[var(--color-reject)]/20 text-[var(--color-reject)] rounded-lg hover:bg-[var(--color-reject)]/30 transition-colors flex items-center gap-2"
                title="Logout"
              >
                <LogOut size={18} />
              </button>
              <button 
                onClick={() => setIsEditing(true)}
                className="px-4 py-2 bg-[var(--color-surface-hover)] text-[var(--color-ink)] rounded-lg hover:bg-[var(--color-border)] transition-colors"
              >
                Edit Profile
              </button>
            </>
          )}
        </div>
      </div>

      {/* User Info */}
      <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column - Basic Info */}
        <div className="space-y-6">
          <div className="bg-[var(--color-surface)] rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-[var(--color-ink)] mb-4">Basic Information</h3>
            
            {isEditing ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-[var(--color-muted)] mb-1">First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-[var(--color-surface-hover)] border border-[var(--color-border)] rounded-lg text-[var(--color-ink)] focus:ring-2 focus:ring-[var(--color-signal)] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-[var(--color-muted)] mb-1">Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-[var(--color-surface-hover)] border border-[var(--color-border)] rounded-lg text-[var(--color-ink)] focus:ring-2 focus:ring-[var(--color-signal)] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-[var(--color-muted)] mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-[var(--color-surface-hover)] border border-[var(--color-border)] rounded-lg text-[var(--color-ink)] focus:ring-2 focus:ring-[var(--color-signal)] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-[var(--color-muted)] mb-1">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-[var(--color-surface-hover)] border border-[var(--color-border)] rounded-lg text-[var(--color-ink)] focus:ring-2 focus:ring-[var(--color-signal)] outline-none"
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-[var(--color-muted)]">
                  <Mail size={18} className="text-[var(--color-faint)]" />
                  <span>{user.email}</span>
                </div>
                {user.phone && (
                  <div className="flex items-center gap-3 text-[var(--color-muted)]">
                    <Phone size={18} className="text-[var(--color-faint)]" />
                    <span>{user.phone}</span>
                  </div>
                )}
                {user.age && (
                  <div className="flex items-center gap-3 text-[var(--color-muted)]">
                    <span className="text-[var(--color-faint)] w-[18px] text-center">{user.age}</span>
                    <span>years old</span>
                  </div>
                )}
                {user.gender && (
                  <div className="flex items-center gap-3 text-[var(--color-muted)]">
                    <Heart size={18} className="text-[var(--color-faint)]" />
                    <span>{user.gender}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {user.location && (
            <div className="bg-[var(--color-surface)] rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-[var(--color-ink)] mb-3">Location</h3>
              <div className="flex items-center gap-3 text-[var(--color-muted)]">
                <MapPin size={18} className="text-[var(--color-faint)]" />
                <span>{user.location}</span>
              </div>
            </div>
          )}
        </div>

        {/* Middle & Right Column - About & More */}
        <div className="md:col-span-2 space-y-6">
          {/* About */}
          <div className="bg-[var(--color-surface)] rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-[var(--color-ink)] mb-4">About</h3>
            {isEditing ? (
              <textarea
                name="about"
                value={formData.about || ''}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 bg-[var(--color-surface-hover)] border border-[var(--color-border)] rounded-lg text-[var(--color-ink)] focus:ring-2 focus:ring-[var(--color-signal)] outline-none resize-none"
                placeholder="Tell us about yourself..."
              />
            ) : (
              <p className="text-[var(--color-muted)] leading-relaxed">
                {user.about || 'No about information added yet.'}
              </p>
            )}
          </div>

          {/* Skills */}
          {user.skills && user.skills.length > 0 && (
            <div className="bg-[var(--color-surface)] rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-[var(--color-ink)] mb-4 flex items-center gap-2">
                <Sparkles size={20} className="text-[var(--color-signal)]" />
                Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {user.skills.map((skill, index) => (
                  <span 
                    key={index}
                    className="px-4 py-2 bg-[var(--color-signal)]/20 text-[var(--color-signal)] rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Work Experience */}
          {user.work && (
            <div className="bg-[var(--color-surface)] rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-[var(--color-ink)] mb-4 flex items-center gap-2">
                <Briefcase size={20} className="text-[var(--color-merge)]" />
                Work Experience
              </h3>
              {isEditing ? (
                <textarea
                  name="work"
                  value={formData.work || ''}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-3 bg-[var(--color-surface-hover)] border border-[var(--color-border)] rounded-lg text-[var(--color-ink)] focus:ring-2 focus:ring-[var(--color-signal)] outline-none resize-none"
                  placeholder="Describe your work experience..."
                />
              ) : (
                <p className="text-[var(--color-muted)] leading-relaxed">{user.work}</p>
              )}
            </div>
          )}

          {/* Education */}
          {user.education && (
            <div className="bg-[var(--color-surface)] rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-[var(--color-ink)] mb-4 flex items-center gap-2">
                <GraduationCap size={20} className="text-[var(--color-merge)]" />
                Education
              </h3>
              {isEditing ? (
                <textarea
                  name="education"
                  value={formData.education || ''}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-3 bg-[var(--color-surface-hover)] border border-[var(--color-border)] rounded-lg text-[var(--color-ink)] focus:ring-2 focus:ring-[var(--color-signal)] outline-none resize-none"
                  placeholder="Describe your education..."
                />
              ) : (
                <p className="text-[var(--color-muted)] leading-relaxed">{user.education}</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

