import { NavLink, Outlet, useNavigate } from "react-router-dom";
import BackgroundBlobs from "../components/BackgroundBlobs";
import ThemeToggle from "../components/ThemeToggle";
import { useAuth } from "../context/AuthContext";

const NAV = [
  { to: "/admin/products", label: "Products" },
  { to: "/admin/orders", label: "Orders" },
];

export default function AdminLayout() {
  const { signOut, session } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate("/admin/login", { replace: true });
  };

  return (
    <div className="relative min-h-screen">
      <BackgroundBlobs />

      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-4 p-3 sm:p-6 lg:flex-row">
        <aside className="glass-panel flex h-fit flex-row items-center gap-2 rounded-2xl p-3 lg:sticky lg:top-6 lg:w-56 lg:flex-col lg:items-stretch lg:gap-4 lg:p-5">
          <div className="hidden lg:block">
            <p className="font-display text-lg text-[color:var(--ink)]">Voile Atelier</p>
            <p className="text-xs text-[color:var(--ink-faint)]">Admin Panel</p>
          </div>

          <nav className="flex flex-1 gap-1 lg:flex-col">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[color:var(--brand)] text-white"
                      : "text-[color:var(--ink-soft)] hover:bg-white/30"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 lg:mt-4 lg:flex-col lg:items-stretch">
            <ThemeToggle />
            <button
              onClick={handleSignOut}
              className="glass-panel-strong rounded-full px-3 py-2 text-xs font-semibold text-[color:var(--ink)] transition-transform hover:scale-105 active:scale-95 lg:rounded-xl lg:text-left"
              title={session?.user?.email}
            >
              Sign out
            </button>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
