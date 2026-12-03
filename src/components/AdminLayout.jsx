import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Map,
  Compass,
  Building2,
  Users,
  Handshake,
  MessageSquareQuote,
  Newspaper,
  Images,
  CalendarCheck,
  Mail,
  Briefcase,
  Settings,
  LogOut,
  Menu,
  X,
  Plane,
} from "lucide-react";
import { clearAuth } from "../api/adminApi";

const menuItems = [
  { to: "/", label: "Boshqaruv", icon: LayoutDashboard, end: true },
  { to: "/destinations", label: "Yo'nalishlar", icon: Compass },
  { to: "/tours", label: "Turlar", icon: Map },
  { to: "/hotels", label: "Mehmonxonalar", icon: Building2 },
  { to: "/team", label: "Jamoa", icon: Users },
  { to: "/partners", label: "Hamkorlar", icon: Handshake },
  { to: "/testimonials", label: "Mijoz sharhlari", icon: MessageSquareQuote },
  { to: "/news", label: "Yangiliklar", icon: Newspaper },
  { to: "/gallery", label: "Galereya", icon: Images },
  { to: "/bookings", label: "Bronlar", icon: CalendarCheck },
  { to: "/contacts", label: "Murojaatlar", icon: Mail },
  { to: "/vacancies", label: "Vakansiyalar", icon: Briefcase },
  { to: "/settings", label: "Sozlamalar", icon: Settings },
];

export function AdminLayout() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    clearAuth();
    navigate("/login");
  };

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
      isActive
        ? "bg-white text-[#0b5d46] font-semibold shadow-sm"
        : "text-emerald-100 hover:bg-[#074231] hover:text-white"
    }`;

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#0b5d46] text-white flex flex-col transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="h-16 px-5 flex items-center justify-between border-b border-[#074231]">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-white/15 flex items-center justify-center text-white">
              <Plane className="h-5 w-5" />
            </div>
            <span className="font-bold text-base tracking-tight">MyRich Admin</span>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-slate-400 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setSidebarOpen(false)}
                className={linkClass}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="p-3 border-t border-slate-800">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            <span>Chiqish</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between lg:justify-end">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="text-sm text-slate-600 font-medium">
            MyRich Travel Boshqaruv Paneli
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
