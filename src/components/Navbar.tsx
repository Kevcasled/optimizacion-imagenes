import { NavLink } from "react-router-dom";
import {
  Home,
  ImageIcon,
  Timer,
  Paintbrush,
  Frame,
  BookOpen,
} from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const navItems = [
  { to: "/", label: "Inicio", icon: Home },
  { to: "/ejercicio1", label: "Optimización", icon: ImageIcon },
  { to: "/ejercicio2", label: "Lazy Loading", icon: Timer },
  { to: "/ejercicio3", label: "Canvas", icon: Paintbrush },
  { to: "/ejercicio4", label: "Figma", icon: Frame },
  { to: "/ejercicio5", label: "Tutorial", icon: BookOpen },
];

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50">
      <nav
        className="
          backdrop-blur-md
          bg-white/70 dark:bg-gray-900/60
          border-b border-white/40 dark:border-white/10
          shadow-[0_4px_24px_-4px_rgba(0,0,0,0.08)] dark:shadow-[0_4px_24px_-4px_rgba(0,0,0,0.4)]
          px-6 py-3
          flex items-center justify-between gap-4
          transition-colors duration-300
        "
      >
        {/* Brand */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-7 h-7 rounded-lg bg-blue-500 dark:bg-blue-400 flex items-center justify-center shadow-sm">
            <ImageIcon className="w-4 h-4 text-white" strokeWidth={2.5} />
          </div>
          <span className="font-semibold text-sm text-gray-900 dark:text-white tracking-tight hidden sm:block">
            Optimización
          </span>
        </div>

        {/* Nav links */}
        <ul className="flex items-center gap-1 flex-wrap">
          {navItems.map(({ to, label, icon: Icon }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  `flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-blue-500/15 dark:bg-blue-400/20 text-blue-600 dark:text-blue-300"
                      : "text-gray-600 dark:text-gray-300 hover:bg-gray-100/80 dark:hover:bg-white/10 hover:text-gray-900 dark:hover:text-white"
                  }`
                }
              >
                <Icon className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />
                <span className="hidden md:inline">{label}</span>
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Theme toggle */}
        <div className="shrink-0">
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
