import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ChevronDown, Bell } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const servicesItems = [
  { label: 'Open New Account', path: '/services/open-account' },
  { label: 'Open New Certificate of Deposit', path: '/services' },
  { label: 'Cheque Book Order', path: '/services' },
  { label: 'E-Statement', path: '/services' },
  { label: 'Create Alerts', path: '/services' },
  { label: 'SMS Banking Configuration', path: '/services' },
  { label: 'Stop Cheque Payment', path: '/services' },
  { label: "Request Manager's Cheque", path: '/services' },
  { label: 'Personal Financial Summary', path: '/services' },
];

const authNavItems = [
  { label: 'My Dashboard', path: '/dashboard' },
  { label: 'My Accounts', path: '/accounts' },
  { label: 'My Cards', path: '/dashboard' },
  { label: 'Transfers', path: '/transfers' },
  { label: 'Bill Payments', path: '/transfers' },
  { label: 'Services', path: '/services', dropdown: servicesItems },
  { label: 'User Options', path: '/dashboard' },
];

const publicNavItems = [
  { label: 'Personal Banking', path: '/' },
  { label: 'Calculators', path: '/calculators' },
  { label: 'Services', path: '/services' },
  { label: 'Blog', path: '/blog' },
  { label: 'Fraud Education', path: '/fraud-education' },
];

export function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);

  const navItems = isAuthenticated ? authNavItems : publicNavItems;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-40" role="banner">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16">
          <Link to={isAuthenticated ? '/dashboard' : '/'} className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-white font-serif text-lg font-bold">S</span>
            </div>
            <span className="font-serif text-xl text-neutral-dark hidden sm:block">Sagicor Bank</span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) =>
              item.dropdown ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <Link
                    to={item.path}
                    className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors min-h-[44px] ${
                      location.pathname.startsWith('/services')
                        ? 'text-primary bg-primary/5'
                        : 'text-gray-700 hover:text-primary hover:bg-gray-50'
                    }`}
                  >
                    {item.label}
                    <ChevronDown size={16} />
                  </Link>
                  {servicesOpen && (
                    <div className="absolute top-full left-0 w-72 bg-white rounded-lg shadow-lg border border-gray-100 py-2 z-50">
                      {item.dropdown.map((sub) => (
                        <Link
                          key={sub.label}
                          to={sub.path}
                          className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-primary/5 hover:text-primary"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.label}
                  to={item.path}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors min-h-[44px] flex items-center ${
                    location.pathname === item.path
                      ? 'text-primary bg-primary/5'
                      : 'text-gray-700 hover:text-primary hover:bg-gray-50'
                  }`}
                >
                  {item.label}
                </Link>
              )
            )}
          </div>

          <div className="flex items-center gap-2">
            {isAuthenticated ? (
              <>
                <button
                  type="button"
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-gray-100 relative"
                  aria-label="Notifications"
                >
                  <Bell size={20} />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
                </button>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setUserOpen(!userOpen)}
                    className="flex items-center gap-2 min-h-[44px] px-2 rounded-lg hover:bg-gray-100"
                    aria-expanded={userOpen}
                    aria-haspopup="true"
                  >
                    <img
                      src={`https://i.pravatar.cc/150?img=${user.avatar}`}
                      alt=""
                      className="w-8 h-8 rounded-full"
                    />
                    <span className="hidden md:block text-sm font-medium">{user.name}</span>
                    <ChevronDown size={16} />
                  </button>
                  {userOpen && (
                    <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-lg shadow-lg border py-1 z-50">
                      <Link to="/dashboard" className="block px-4 py-2 text-sm hover:bg-gray-50" onClick={() => setUserOpen(false)}>
                        My Profile
                      </Link>
                      <Link to="/accounts" className="block px-4 py-2 text-sm hover:bg-gray-50" onClick={() => setUserOpen(false)}>
                        My Accounts
                      </Link>
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <Link to="/login" className="btn-teal text-sm px-4">
                Login
              </Link>
            )}

            <button
              type="button"
              className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-gray-100"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setMobileOpen(false)} aria-hidden="true" />
          <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-white shadow-xl flex flex-col">
            <div className="flex items-center justify-between p-4 border-b">
              <span className="font-serif text-lg">Menu</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label="Close menu"
              >
                <X size={24} />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-4 space-y-1" aria-label="Mobile navigation">
              {navItems.map((item) =>
                item.dropdown ? (
                  <div key={item.label}>
                    <p className="px-3 py-2 text-sm font-semibold text-gray-500">{item.label}</p>
                    {item.dropdown.map((sub) => (
                      <Link
                        key={sub.label}
                        to={sub.path}
                        onClick={() => setMobileOpen(false)}
                        className="block px-6 py-3 text-sm hover:bg-primary/5 rounded-lg min-h-[44px]"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link
                    key={item.label}
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-3 text-sm font-medium hover:bg-primary/5 rounded-lg min-h-[44px]"
                  >
                    {item.label}
                  </Link>
                )
              )}
              {!isAuthenticated && (
                <Link to="/login" onClick={() => setMobileOpen(false)} className="btn-teal w-full mt-4">
                  Login to Online Banking
                </Link>
              )}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
