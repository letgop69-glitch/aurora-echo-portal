import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function Header({ user, navigation }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const defaultNavigation = [
    { label: 'Home', route: '/' },
    { label: 'Programs', route: '/programs' },
    { label: 'Exercises', route: '/exercises' },
    { label: 'Skills', route: '/skills' },
    { label: 'Progress', route: '/progress' },
    { label: 'Calendar', route: '/calendar' },
    { label: 'Profile', route: '/profile' },
  ];

  const navLinks = navigation || defaultNavigation;

  const defaultUser = {
    name: 'Guest User',
    avatar: 'https://placehold.co/40x40/5E6AD2/ffffff?text=U',
  };

  const currentUser = user || defaultUser;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-[#0a0a0c]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-8">
          <Link
            to="/"
            className="flex items-center gap-2 text-xl font-semibold tracking-tight text-white transition-opacity duration-250 hover:opacity-80"
            style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#5E6AD2] text-sm font-bold">
              SC
            </span>
            <span className="hidden sm:inline">Skill Calisthenics</span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.route}
                to={link.route}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-medium transition-all duration-250 ${
                    isActive
                      ? 'bg-white/10 text-white'
                      : 'text-white/60 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative hidden md:block">
            {searchOpen ? (
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Icon
                    name="Search"
                    className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40"
                  />
                  <input
                    type="text"
                    placeholder="Search exercises, programs..."
                    className="h-9 w-64 rounded-lg border border-white/10 bg-white/5 pl-9 pr-4 text-sm text-white placeholder-white/40 outline-none transition-all duration-250 focus:border-[#5E6AD2]/50 focus:ring-2 focus:ring-[#5E6AD2]/20"
                    autoFocus
                    onBlur={() => setSearchOpen(false)}
                  />
                </div>
              </div>
            ) : (
              <button
                onClick={() => setSearchOpen(true)}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-white/60 transition-all duration-250 hover:bg-white/5 hover:text-white"
                aria-label="Search"
              >
                <Icon name="Search" className="h-5 w-5" />
              </button>
            )}
          </div>

          <div className="relative">
            <button
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className="flex items-center gap-2 rounded-lg p-1.5 transition-all duration-250 hover:bg-white/5"
              aria-label="User menu"
            >
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="h-8 w-8 rounded-full object-cover ring-2 ring-white/10"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://placehold.co/40x40/5E6AD2/ffffff?text=U';
                }}
              />
              <Icon
                name="ChevronDown"
                className={`hidden h-4 w-4 text-white/60 transition-transform duration-250 sm:block ${
                  userMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {userMenuOpen && (
              <div className="absolute right-0 top-full mt-2 w-56 rounded-xl border border-white/10 bg-[#141418] p-2 shadow-[0_4px_24px_rgba(0,0,0,0.6)]">
                <div className="mb-2 border-b border-white/5 px-3 py-2">
                  <p className="text-sm font-medium text-white">{currentUser.name}</p>
                  <p className="text-xs text-white/50">View profile</p>
                </div>
                <Link
                  to="/profile"
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-white/70 transition-colors duration-200 hover:bg-white/5 hover:text-white"
                  onClick={() => setUserMenuOpen(false)}
                >
                  <Icon name="User" className="h-4 w-4" />
                  Profile
                </Link>
                <Link
                  to="/progress"
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-white/70 transition-colors duration-200 hover:bg-white/5 hover:text-white"
                  onClick={() => setUserMenuOpen(false)}
                >
                  <Icon name="TrendingUp" className="h-4 w-4" />
                  Progress
                </Link>
                <Link
                  to="/calendar"
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-white/70 transition-colors duration-200 hover:bg-white/5 hover:text-white"
                  onClick={() => setUserMenuOpen(false)}
                >
                  <Icon name="Calendar" className="h-4 w-4" />
                  Calendar
                </Link>
                <div className="my-1 border-t border-white/5" />
                <button
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-white/70 transition-colors duration-200 hover:bg-white/5 hover:text-[#FF3621]"
                  onClick={() => setUserMenuOpen(false)}
                >
                  <Icon name="LogOut" className="h-4 w-4" />
                  Sign out
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-white/60 transition-all duration-250 hover:bg-white/5 hover:text-white lg:hidden"
            aria-label="Toggle menu"
          >
            <Icon name={mobileMenuOpen ? 'X' : 'Menu'} className="h-5 w-5" />
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-white/5 bg-[#0a0a0c]/95 backdrop-blur-xl lg:hidden">
          <div className="px-4 py-3">
            <div className="relative mb-4">
              <Icon
                name="Search"
                className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40"
              />
              <input
                type="text"
                placeholder="Search exercises, programs..."
                className="h-10 w-full rounded-lg border border-white/10 bg-white/5 pl-9 pr-4 text-sm text-white placeholder-white/40 outline-none transition-all duration-250 focus:border-[#5E6AD2]/50 focus:ring-2 focus:ring-[#5E6AD2]/20"
              />
            </div>
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.route}
                  to={link.route}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-250 ${
                      isActive
                        ? 'bg-[#5E6AD2]/20 text-[#5E6AD2]'
                        : 'text-white/60 hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
