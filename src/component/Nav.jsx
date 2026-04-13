import { NavLink } from "react-router-dom";
export default function Nav() {
  return (
    <nav className="bg-slate-800 p-4 flex gap-6">
      
      <NavLink
        to="/"
        className={({ isActive }) =>
          isActive
            ? "text-yellow-400 border-b-2 border-yellow-400"
            : "text-white hover:text-sky-400"
        }
      >
        Home
      </NavLink>

      <NavLink
        to="/about"
        className={({ isActive }) =>
          isActive
            ? "text-yellow-400 border-b-2 border-yellow-400"
            : "text-white hover:text-sky-400"
        }
      >
        About
      </NavLink>

      <NavLink
        to="/news"
        className={({ isActive }) =>
          isActive
            ? "text-yellow-400 border-b-2 border-yellow-400"
            : "text-white hover:text-sky-400"
        }
      >
        News
      </NavLink>

      <NavLink
        to="/details/1"
        className={({ isActive }) =>
          isActive
            ? "text-yellow-400 border-b-2 border-yellow-400"
            : "text-white hover:text-sky-400"
        }
      >
        Details-1
      </NavLink>

      <NavLink
        to="/details/2"
        className={({ isActive }) =>
          isActive
            ? "text-yellow-400 border-b-2 border-yellow-400"
            : "text-white hover:text-sky-400"
        }
      >
        Details-2
      </NavLink>

    </nav>
  );
}
