
import { Search, Bell, Menu } from "lucide-react";

function Navbar({ setIsOpen }) {
  return (
    <header className="navbar">
      <button
        className="menu-toggle"
        onClick={() => setIsOpen(true)}
      >
        <Menu size={24} />
      </button>

      <div className="navbar-search">
        <Search size={20} />
        <input type="text" placeholder="Search anything..." />
      </div>

      <div className="navbar-right">
        <button className="notification-btn">
          <Bell size={22} />
          <span className="notification-dot"></span>
        </button>

        <div className="profile">
          <div className="profile-avatar">JD</div>

          <div className="profile-info">
            <h4>John Doe</h4>
            <p>Admin</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
