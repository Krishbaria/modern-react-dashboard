
import {
  LayoutDashboard,
  Users,
  ShoppingCart,
  Package,
  Settings,
  LogOut,
  X,
} from "lucide-react";

function Sidebar({ isOpen, setIsOpen }) {
  return (
    <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>
      <div className="sidebar-header">
        <div className="logo">
          <LayoutDashboard size={24} />
          <span>DashPro</span>
        </div>

        <button className="close-sidebar" onClick={() => setIsOpen(false)}>
          <X size={22} />
        </button>
      </div>

      <div className="sidebar-menu">
        <p className="menu-title">MENU</p>

        <a href="#dashboard" className="menu-item active">
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </a>

        <a href="#users" className="menu-item">
          <Users size={20} />
          <span>Users</span>
        </a>

        <a href="#orders" className="menu-item">
          <ShoppingCart size={20} />
          <span>Orders</span>
        </a>

        <a href="#products" className="menu-item">
          <Package size={20} />
          <span>Products</span>
        </a>

        <p className="menu-title">GENERAL</p>

        <a href="#settings" className="menu-item">
          <Settings size={20} />
          <span>Settings</span>
        </a>
      </div>

      <div className="sidebar-bottom">
        <a href="#logout" className="menu-item">
          <LogOut size={20} />
          <span>Logout</span>
        </a>
      </div>
    </aside>
  );
}

export default Sidebar;
