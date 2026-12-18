import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const studentLinks = [
  { to: "/", label: "Dashboard" },
  { to: "/apply", label: "Apply for Hostel" },
  { to: "/rooms", label: "Room Availability" },
  { to: "/allocation", label: "My Allocation" },
  { to: "/complaints", label: "Complaints" },
  { to: "/leave", label: "Leave Application" },
  { to: "/visitors", label: "Visitor Pass" },
  { to: "/notices", label: "Notices" },
];

const wardenLinks = [
  { to: "/", label: "Vacancy Dashboard" },
  { to: "/warden/applications", label: "Applications" },
  { to: "/warden/complaints", label: "Complaints" },
  { to: "/warden/notices", label: "Post Notice" },
];

const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const links = user?.role === "warden" || user?.role === "admin" ? wardenLinks : studentLinks;

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">HostelSync</div>
        <span className="brand-sub">Room Directory</span>
        <nav>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <div>{user?.fullName}</div>
          <div style={{ marginBottom: 10 }}>{user?.email}</div>
          <button className="btn btn-outline" style={{ width: "100%" }} onClick={logout}>
            Log out
          </button>
        </div>
      </aside>
      <main className="main-content">{children}</main>
    </div>
  );
};

export default Layout;
