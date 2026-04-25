import React, { useState } from "react";
import { Link,useNavigate } from "react-router-dom";

function AdminHeader() {
  const [collapsed, setCollapsed] = useState(true);
  const [showMobile, setShowMobile] = useState(false);
  const navigate=useNavigate()
  const logout=()=>{
    const email=localStorage.getItem("adminEmail")
    if(email!=null)
    {
      localStorage.removeItem("adminEmail")
      navigate("/adminLogin")
    }
  }

  return (
    <>
      {/* ===== Top Navbar ===== */}
      <nav
        className="navbar navbar-dark sticky-top px-3 tripease-navbar"
        style={{ height: "60px" ,zIndex: 2100}}
      >
        <button
          className="btn btn-outline-light d-lg-none"
          onClick={() => setShowMobile(!showMobile)}
        >
          <i className="fa-solid fa-bars"></i>
        </button>

        <button
          className="btn btn-outline-light d-none d-lg-block"
          onClick={() => setCollapsed(!collapsed)}
        >
          <i className="fa-solid fa-bars"></i>
        </button>

        <span className="navbar-brand ms-2 fw-bold">
          ✈️ Tripease Admin
        </span>
      </nav>

      {/* ===== Sidebar ===== */}
      {/* <div
        className={`tripease-sidebar text-white position-fixed start-0 
        ${showMobile ? "d-block" : "d-none d-lg-block"}`}
        style={{
          top: "60px",
          width: collapsed ? "80px" : "240px",
          height: "calc(100vh - 60px)",
          transition: "0.3s",
        }}
      > */}
      <div
  className={`tripease-sidebar text-white position-fixed start-0 
  ${showMobile ? "d-block" : "d-none d-lg-block"}`}
  style={{
    top: "60px",
    width: collapsed ? "80px" : "240px",
    height: "calc(100vh - 60px)",
    transition: "0.3s",
    zIndex: 2000   // ✅ MAKE THIS BIGGER
  }}
>
        <ul className="nav flex-column pt-3">

          <li className="nav-item">
            <Link className="nav-link text-white menu-item" to="/admindashboard">
              <i className="fa-solid fa-gauge me-2"></i>
              {!collapsed && "Dashboard"}
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link text-white menu-item" to="/adminEditProfile">
              <i className="fa-solid fa-user-edit me-2"></i>
              {!collapsed && "EditProfile"}
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link text-white menu-item" to="/changePassword">
              <i className="fa-solid fa-gear me-2"></i>
              {!collapsed && "Settings"}
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link text-white menu-item" to="/profileUpload">
              <i className="fa-solid fa-upload me-2"></i>
              {!collapsed && "Profile Upload"}
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link text-white menu-item" to="/allContacts">
              <i className="fa-solid fa-address-book me-2"></i>
              {!collapsed && "AllContacts"}
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link text-white menu-item" to="/allFeedbacks">
              <i className="fa-solid fa-comment me-2"></i>
              {!collapsed && "AllFeedbacks"}
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link text-white menu-item" to="/allUsers">
              <i className="fa-solid fa-users me-2"></i>
              {!collapsed && "AllUsers"}
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link text-white menu-item" to="/allCompanies">
              <i className="fa-solid fa-building me-2"></i>
              {!collapsed && "AllCompanies"}
            </Link>
          </li>

          {/* <li className="nav-item mt-3">
            <button className="btn btn-link" style={{textDecoration:"none"}} onClick={()=>{logout()}}>
              <i className="fa-solid fa-right-from-bracket me-2"></i>
              {!collapsed && "Logout"}
            </button>
          </li> */}

          <li className="nav-item">
            <button
              className="nav-link text-white menu-item w-100 text-start border-0 bg-transparent"
              onClick={logout}
            >
              <i className="fa-solid fa-right-from-bracket me-2"></i>
              {!collapsed && "Logout"}
            </button>
          </li>

        </ul>
      </div>

      {/* ===== Styling ===== */}
      <style>
        {`
          /* ===== Navbar Styling ===== */
          .tripease-navbar {
            background: linear-gradient(90deg, #1e3c72, #2a5298);
            box-shadow: 0 3px 12px rgba(0, 0, 0, 0.3);
          }

          .navbar-brand {
            font-size: 20px;
            letter-spacing: 1px;
          }

          /* ===== Sidebar Styling ===== */
          .tripease-sidebar {
            background: linear-gradient(180deg, #141e30, #243b55);
            box-shadow: 4px 0 12px rgba(0, 0, 0, 0.4);
          }

          .nav-link {
            font-size: 15px;
            display: flex;
            align-items: center;
          }

          .nav-link i {
            font-size: 18px;
            min-width: 30px;
            text-align: center;
          }

          .menu-item {
            padding: 14px 20px;
            transition: all 0.3s ease;
            border-left: 4px solid transparent;
          }

          .menu-item:hover {
            background: rgba(13, 110, 253, 0.2);
            border-left: 4px solid #0d6efd;
            transform: translateX(6px);
            color: #ffffff !important;
          }

          /* Logout Special Effect */
          .logout-item:hover {
            background: rgba(220, 53, 69, 0.2);
            border-left: 4px solid #dc3545;
          }

          /* Smooth Sidebar Collapse */
          .tripease-sidebar {
            transition: width 0.3s ease;
          }
        `}
      </style>
    </>
  );
}

export default AdminHeader;