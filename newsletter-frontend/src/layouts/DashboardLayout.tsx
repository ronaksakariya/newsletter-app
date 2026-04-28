import { useState } from "react";
import type { ReactNode } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    navigate("/login");
  };

  const navLinks = [
    { name: "Dashboard", path: "/dashboard", icon: "dashboard" },
    { name: "Subscribers", path: "/subscribers", icon: "group" },
    { name: "Lists", path: "/lists", icon: "format_list_bulleted" },
    { name: "Campaigns", path: "/campaigns", icon: "mail" },
    { name: "Analytics", path: "/analytics", icon: "analytics" },
    { name: "Settings", path: "/settings", icon: "settings" },
  ];

  return (
    <div className="bg-surface text-on-surface font-body antialiased selection:bg-primary-fixed selection:text-on-primary-fixed min-h-screen">
      {/* Mobile Drawer Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-surface-container-low/80 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* SideNavBar */}
      <nav
        className={`h-screen w-64 fixed left-0 top-0 overflow-y-auto bg-surface-container-low no-border tonal-shift-boundary flat no-shadows flex flex-col font-headline z-50 transition-transform duration-300 md:translate-x-0 ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand/Header */}
        <div className="px-6 py-8 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-on-primary">
              edit_document
            </span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-on-background tracking-tighter">
              Editorial Curator
            </h1>
            <p className="text-sm text-on-surface-variant font-medium">
              Premium Publishing
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 px-4 space-y-1">
          {navLinks.map((link) => {
            const isActive = link.path === '/' 
                ? location.pathname === '/' 
                : location.pathname.startsWith(link.path);
            return (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={
                  isActive
                    ? "bg-primary-fixed text-primary border-l-4 border-primary font-semibold py-3 px-6 flex items-center gap-3 rounded-r-xl relative -ml-4 pl-10"
                    : "text-on-surface-variant hover:text-primary py-3 px-6 flex items-center gap-3 transition-colors duration-200 hover:bg-surface-container-high rounded-xl"
                }
              >
                <span
                  className={`material-symbols-outlined ${
                    isActive ? "[font-variation-settings:'FILL'_1]" : ""
                  }`}
                >
                  {link.icon}
                </span>
                <span className={isActive ? "text-sm" : "font-medium text-sm"}>
                  {link.name}
                </span>
              </Link>
            );
          })}
        </div>

        {/* CTA */}
        <div className="p-6 mt-auto">
          <button className="w-full bg-[linear-gradient(135deg,#4648d4_0%,#6063ee_100%)] text-white py-3 rounded-xl font-medium shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 mb-8">
            <span className="material-symbols-outlined text-lg">add</span>
            New Campaign
          </button>
        </div>
      </nav>

      {/* TopAppBar */}
      <header className="fixed top-0 right-0 left-0 md:left-64 h-16 z-30 bg-surface/80 backdrop-blur-xl no-border-bottom tonal-depth-only flat flex justify-between items-center px-8 md:w-[calc(100%-16rem)] font-headline transition-all">
        {/* Left: Product Name / Mobile Menu Toggle */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden text-on-surface-variant hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
          <span className="text-xl font-bold text-on-background tracking-tighter hidden md:block">
            Newsletter Admin
          </span>
          {/* Search Bar Removed */}
        </div>

        {/* Right: Actions & Profile */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <button className="text-on-surface-variant hover:text-primary transition-colors relative">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-0 right-0 w-2 h-2 bg-error rounded-full" />
            </button>
            <button className="text-on-surface-variant hover:text-primary transition-colors">
              <span className="material-symbols-outlined">help_outline</span>
            </button>
          </div>
          <div className="flex items-center gap-3 border-l border-outline-variant/20 pl-6">
            <span className="text-sm font-medium text-primary hidden sm:block">
              Curator Pro
            </span>
            <img
              alt="User Profile Avatar"
              className="w-8 h-8 rounded-full border-2 border-surface-container-high cursor-pointer"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYqjtvKrkcVyiGHmQvAup_Ksbr7f7GBaQTK712OLYsNHvu-e5dFdHpOWnYj261QHdTNkNhv76C-wwcaX67U1V33pJDPGQ6Vadns7lTFjEx4aiCaXAqCw16DPSvTrdn5X2zvWN_7OPpEuAgbyvgydsqTXK24u8AGbDJWEtX8XHik9EXZplgrLrhh0-STkRWtDX28mpNsMswR9W1RW1brmqh9wXytLrwL8yAw8CnB2mj7drYo22GaWhY35APeOggfknPW8lvOqakxug"
            />
            <button
              onClick={handleLogout}
              title="Logout"
              className="text-on-surface-variant hover:text-error transition-colors ml-2 flex items-center justify-center"
            >
              <span className="material-symbols-outlined">logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Canvas */}
      <main className="pt-24 pb-12 px-4 sm:px-8 md:ml-64 min-h-screen">
        {children}
      </main>
    </div>
  );
}
