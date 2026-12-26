import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  ExternalLink,
  LayoutDashboard,
  Link2,
  LogOut,
  UserCog,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Avatar from '../common/Avatar';
import Button from '../common/Button';

const navItems = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/dashboard/links', label: 'Links', icon: Link2, end: false },
  { to: '/dashboard/settings', label: 'Profile Settings', icon: UserCog, end: false },
];

const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);

  const publicPath = user?.username ? `/${user.username}` : '/';

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await logout();
      navigate('/login', { replace: true });
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:gap-8 lg:px-8 lg:py-8">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block">
        <div className="sticky top-24 space-y-5 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
          {/* User Card */}
          <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
            <Avatar
              src={user?.avatarUrl}
              name={user?.displayName || user?.username}
              size="md"
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-slate-900">
                {user?.displayName || user?.username}
              </p>
              <p className="truncate text-xs font-medium text-violet-600">
                @{user?.username}
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav aria-label="Dashboard navigation" className="space-y-1">
            {navItems.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-violet-50 text-violet-700'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                {label}
              </NavLink>
            ))}

            <a
              href={publicPath}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
            >
              <span className="truncate">Public Profile</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
            </a>
          </nav>

          <div className="border-t border-slate-100 pt-3">
            <Button
              variant="secondary"
              size="sm"
              fullWidth
              loading={loggingOut}
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Logout
            </Button>
          </div>
        </div>
      </aside>

      {/* Mobile Tab Navigation */}
      <nav
        aria-label="Mobile dashboard navigation"
        className="flex items-center gap-2 overflow-x-auto rounded-2xl border border-slate-200/80 bg-white p-1.5 shadow-sm lg:hidden"
      >
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                isActive
                  ? 'bg-violet-600 text-white shadow-sm shadow-violet-600/20'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`
            }
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            {label}
          </NavLink>
        ))}
        <a
          href={publicPath}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900 sm:text-sm"
        >
          <span>View</span>
          <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </a>
      </nav>

      {/* Main Content */}
      <main className="min-w-0 flex-1">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
