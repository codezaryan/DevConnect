import React, { useState, useEffect, useRef } from 'react'
import { NavLink, useNavigate, useLocation } from 'react-router-dom'
import { Sun, Moon, LogOut, Sparkles, Home, Menu, X, ChevronDown, User } from 'lucide-react'

// eslint-disable-next-line react-refresh/only-export-components
export function getStoredUser() {
    try {
        const storedUser = localStorage.getItem('user');
        return storedUser ? JSON.parse(storedUser) : null;
    } catch {
        return null;
    }
}

// eslint-disable-next-line react-refresh/only-export-components
function getInitialTheme() {
    try {
        const stored = localStorage.getItem('theme');
        if (stored === 'dark' || stored === 'light') return stored;
    } catch {
        // ignore, fall through to system preference
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

const navPillClass = ({ isActive }) =>
    `flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors ${
        isActive
            ? 'bg-[var(--color-surface-hover)] text-[var(--color-signal)]'
            : 'text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:bg-[var(--color-surface-hover)]'
    }`;

export default function Header() {
    const [user, setUser] = useState(() => getStoredUser());
    const [theme, setTheme] = useState(getInitialTheme);
    const [menuOpen, setMenuOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const profileRef = useRef(null);
    const navigate = useNavigate();
    const location = useLocation();

    // Apply the theme to <html> and persist it whenever it changes
    useEffect(() => {
        document.documentElement.classList.toggle('dark', theme === 'dark');
        try {
            localStorage.setItem('theme', theme);
        } catch {
            // localStorage unavailable — theme just won't persist across reloads
        }
    }, [theme]);

    // Close mobile menu / profile dropdown on route change
    useEffect(() => {
        setMenuOpen(false);
        setProfileOpen(false);
    }, [location.pathname]);

    // Close profile dropdown on outside click
    useEffect(() => {
        function handleClickOutside(e) {
            if (profileRef.current && !profileRef.current.contains(e.target)) {
                setProfileOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('user');
        setUser(null);
        setMenuOpen(false);
        setProfileOpen(false);
        navigate('/login');
    };

    const themeToggle = () => {
        setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
    };

    const ThemeButton = ({ className = '' }) => (
        <button
            onClick={themeToggle}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className={`flex items-center justify-center w-9 h-9 rounded-full text-[var(--color-muted)] hover:text-[var(--color-signal)] hover:bg-[var(--color-surface-hover)] transition-colors ${className}`}
        >
            {theme === 'dark' ? <Sun size={18} strokeWidth={2} /> : <Moon size={18} strokeWidth={2} />}
        </button>
    );

    const Avatar = ({ size = 'w-8 h-8', ring = false }) =>
        user?.photoUrl ? (
            <img
                src={user.photoUrl}
                alt={user.firstName}
                className={`${size} rounded-full object-cover ${
                    ring ? 'ring-2 ring-[var(--color-signal)] ring-offset-2 ring-offset-[var(--color-surface)]' : 'border border-[var(--color-border)]'
                }`}
            />
        ) : (
            <div className={`${size} rounded-full bg-[var(--color-signal)] flex items-center justify-center text-white font-semibold text-sm`}>
                {user?.firstName?.[0] || 'U'}
            </div>
        );

    return (
        <header className="sticky top-0 z-50 backdrop-blur-md bg-[var(--color-surface)]/85 border-b border-[var(--color-border)]">
            <nav className="flex items-center justify-between px-4 sm:px-6 py-3 mx-auto">
                {/* Logo */}
                <NavLink to={'/home'} className="flex items-center gap-1.5 font-bold text-lg sm:text-xl text-[var(--color-signal)] shrink-0">
                    <Sparkles size={20} strokeWidth={2.25} className="text-[var(--color-match)]" />
                    DevTinder
                </NavLink>

                {/* Desktop center nav */}
                {user && (
                    <div className="hidden md:flex items-center gap-1">
                        <NavLink to={'/home'} className={navPillClass} end>
                            <Home size={16} strokeWidth={2} />
                            Discover
                        </NavLink>
                        <NavLink to={'/ai'} className={navPillClass}>
                            <Sparkles size={16} strokeWidth={2} />
                            DevAI
                        </NavLink>
                    </div>
                )}

                {/* Desktop right cluster */}
                <div className="hidden md:flex items-center gap-2">
                    <ThemeButton />
                    {user ? (
                        <div className="relative" ref={profileRef}>
                            <button
                                onClick={() => setProfileOpen((o) => !o)}
                                className="flex items-center gap-2 pl-1.5 pr-2.5 py-1.5 rounded-full hover:bg-[var(--color-surface-hover)] transition-colors"
                            >
                                <Avatar />
                                <span className="text-sm font-medium text-[var(--color-ink)] max-w-[110px] truncate">
                  {user.firstName}
                </span>
                                <ChevronDown
                                    size={14}
                                    strokeWidth={2.5}
                                    className={`text-[var(--color-muted)] transition-transform ${profileOpen ? 'rotate-180' : ''}`}
                                />
                            </button>

                            {profileOpen && (
                                <div className="absolute right-0 mt-2 w-52 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-lg overflow-hidden py-1.5">
                                    <div className="px-3.5 py-2 border-b border-[var(--color-border)]">
                                        <p className="text-sm font-semibold text-[var(--color-ink)] truncate">
                                            {user.firstName} {user.lastName}
                                        </p>
                                    </div>
                                    <NavLink
                                        to={'/profile'}
                                        className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:bg-[var(--color-surface-hover)] transition-colors"
                                    >
                                        <User size={16} strokeWidth={2} />
                                        Profile
                                    </NavLink>
                                    <button
                                        onClick={handleLogout}
                                        className="w-full flex items-center gap-2.5 px-3.5 py-2 text-sm text-[var(--color-reject)] hover:bg-[var(--color-surface-hover)] transition-colors"
                                    >
                                        <LogOut size={16} strokeWidth={2} />
                                        Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="flex items-center gap-2">
                            <NavLink
                                to={'/login'}
                                className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:bg-[var(--color-surface-hover)] transition-colors"
                            >
                                Login
                            </NavLink>
                            <NavLink
                                to={'/signup'}
                                className="px-4 py-1.5 rounded-full text-sm font-semibold text-white bg-[var(--color-match)] hover:bg-[var(--color-match-dim)] transition-colors"
                            >
                                Sign up
                            </NavLink>
                        </div>
                    )}
                </div>

                {/* Mobile controls */}
                <div className="flex items-center gap-1 md:hidden">
                    <ThemeButton />
                    <button
                        onClick={() => setMenuOpen((o) => !o)}
                        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                        className="flex items-center justify-center w-9 h-9 rounded-full text-[var(--color-ink)] hover:bg-[var(--color-surface-hover)] transition-colors"
                    >
                        {menuOpen ? <X size={20} strokeWidth={2} /> : <Menu size={20} strokeWidth={2} />}
                    </button>
                </div>
            </nav>

            {/* Mobile slide-down menu */}
            <div
                className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out ${
                    menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
            >
                <div className="px-4 pb-4 pt-1 border-t border-[var(--color-border)] flex flex-col gap-1">
                    {user ? (
                        <>
                            <div className="flex items-center gap-3 px-2 py-3">
                                <Avatar size="w-10 h-10" ring />
                                <div className="min-w-0">
                                    <p className="text-sm font-semibold text-[var(--color-ink)] truncate">
                                        {user.firstName} {user.lastName}
                                    </p>
                                    <p className="text-xs text-[var(--color-muted)]">View profile</p>
                                </div>
                            </div>
                            <NavLink to={'/home'} className={navPillClass} end>
                                <Home size={16} strokeWidth={2} />
                                Discover
                            </NavLink>
                            <NavLink to={'/ai'} className={navPillClass}>
                                <Sparkles size={16} strokeWidth={2} />
                                DevAI
                            </NavLink>
                            <NavLink to={'/profile'} className={navPillClass}>
                                <User size={16} strokeWidth={2} />
                                Profile
                            </NavLink>
                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-medium text-[var(--color-reject)] hover:bg-[var(--color-surface-hover)] transition-colors text-left"
                            >
                                <LogOut size={16} strokeWidth={2} />
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <NavLink to={'/login'} className={navPillClass}>
                                Login
                            </NavLink>
                            <NavLink
                                to={'/signup'}
                                className="mt-1 px-4 py-2 rounded-full text-sm font-semibold text-white bg-[var(--color-match)] hover:bg-[var(--color-match-dim)] transition-colors text-center"
                            >
                                Sign up
                            </NavLink>
                        </>
                    )}
                </div>
            </div>
        </header>
    )
}