import { NavLink, useLocation } from "react-router-dom";

const navItems = [
  { label: "Dashboard", path: "/" },
  { label: "Transactions", path: "/transactions" },
  { label: "Schools", path: "/schools" },
  { label: "Reports", path: "/reports" },
];

const AppSidebar = () => {
  const location = useLocation();

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-sidebar bg-sidebar border-r border-rule flex flex-col">
      <div className="px-6 py-8">
        <h1 className="font-display text-xl font-bold tracking-tight text-foreground">
          EduTrack
        </h1>
      </div>
      <nav className="flex-1 px-4">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={`block px-4 py-3 text-sm font-medium transition-colors duration-200 ${
                isActive
                  ? "text-primary bg-muted"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {item.label}
            </NavLink>
          );
        })}
      </nav>
      <div className="px-6 py-6 border-t border-rule">
        <p className="text-xs text-muted-foreground">
          Blockchain-verified ledger
        </p>
      </div>
    </aside>
  );
};

export default AppSidebar;
