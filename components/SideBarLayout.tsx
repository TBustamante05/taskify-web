"use client";
import { Home, Settings, CheckSquare, SidebarClose, SidebarOpen, User } from "lucide-react";
import Profile from "./Profile";
import { useState } from "react";

type Props = {
  children: React.ReactNode;
};

function SideBarLayout({ children }: Props) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen">
      {/* SIDEBAR */}
      <aside
        className={`
          flex flex-col justify-between bg-zinc-100 h-screen pt-10 pb-20 pe-5
          transition-all duration-300 flex-shrink-0
          ${collapsed ? "w-[70px]" : "w-[250px] lg:w-[350px]"}
        `}
      >
        {/* Logo */}
        <div className="flex items-center ps-4 overflow-hidden">
          {collapsed ? (
            <img src="/logo-icon.png" alt="Logo" className="w-8 h-8 object-contain" />
            // o un ícono si no tienes imagen:
            // <Home className="w-8 h-8 text-black" />
          ) : (
            <h1 className="text-4xl font-semibold whitespace-nowrap">Taskify</h1>
          )}
        </div>

        {/* Nav */}
        <nav className="flex flex-col gap-4">
          <NavItem icon={<Home size={20} />} label="Dashboard" active collapsed={collapsed} />
          <NavItem icon={<CheckSquare size={20} />} label="Tasks" collapsed={collapsed} />
          <NavItem icon={<Settings size={20} />} label="Settings" collapsed={collapsed} />
        </nav>

        {/* Profile */}
        {collapsed ? (
          <div className="flex justify-center ps-0">
            <User className="w-8 h-8 text-zinc-500" />
          </div>
        ) : (
          <Profile className="ps-5" extra={false} />
        )}
      </aside>

      {/* MAIN */}
      <main className="flex-1 min-w-0 p-10 overflow-y-auto h-screen transition-all duration-300 ">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="mb-5 cursor-pointer"
        >
          {collapsed
            ? <SidebarOpen />
            : <SidebarClose />
          }
        </button>
        {children}
      </main>
    </div>
  );
}

// Componente auxiliar para nav items
function NavItem({
  icon,
  label,
  active = false,
  collapsed,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  collapsed: boolean;
}) {
  const base =
    "flex items-center gap-3 py-5 rounded-e-lg cursor-pointer transition-colors duration-300 overflow-hidden";
  const activeStyle = "bg-black text-white font-bold";
  const inactiveStyle = "hover:bg-gray-200";

  return (
    <span
      className={`${base} ${active ? activeStyle : inactiveStyle} ${
        collapsed ? "justify-center px-0" : "px-6"
      }`}
    >
      <span className="flex-shrink-0">{icon}</span>
      {!collapsed && (
        <span className="whitespace-nowrap transition-opacity duration-200">
          {label}
        </span>
      )}
    </span>
  );
}

export default SideBarLayout;