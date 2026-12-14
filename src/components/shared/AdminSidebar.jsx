import {
  Building2,
  CalendarDays,
  LayoutDashboard,
  Settings,
  LogOut,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const links = [
  {
    icon: LayoutDashboard,
    title: "Dashboard",
    route: "/admin",
  },
  {
    icon: Building2,
    title: "Property Inventory",
    route: "/admin/inventory",
  },
  {
    icon: CalendarDays,
    title: "Viewing Requests",
    route: "/admin/requests",
  },
];

const activeStyles = "bg-[#7D5700] text-white";

function AdminSidebar() {
  return (
    <aside className="fixed top-0 left-0 z-50 w-72 h-screen bg-primary p-4 overflow-y-auto">
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="mb-10">
          <img
            src="/Aqar-Light-Logo.png"
            alt="Aqar Logo"
            className="w-full object-contain"
          />
        </div>

        {/* Navigation */}
        <nav className="flex flex-col flex-1 text-[#7587A7] text-sm font-medium">
          <ul className="flex flex-col gap-2">
            {links.map((link) => {
              const Icon = link.icon;

              return (
                <li key={link.route}>
                  <NavLink
                    to={link.route}
                    end={link.route === "/admin"}
                    className={({ isActive }) =>
                      `flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 hover:text-white transition-colors ${
                        isActive ? activeStyles : ""
                      }`
                    }
                  >
                    <Icon size={20} />
                    <span>{link.title}</span>
                  </NavLink>
                </li>
              );
            })}
          </ul>

          {/* Bottom Actions */}
          <div className="mt-auto flex flex-col gap-2 pt-6">
            <button className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 hover:text-white transition-colors">
              <Settings size={20} />
              <span>Admin Settings</span>
            </button>

            <button className="flex items-center gap-3 p-3 rounded-lg text-red-400 hover:bg-red-400/10 transition-colors">
              <LogOut size={20} />
              <span>Logout</span>
            </button>
          </div>
        </nav>
      </div>
    </aside>
  );
}

export default AdminSidebar;
