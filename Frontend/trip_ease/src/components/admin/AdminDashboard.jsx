import React, { useEffect, useState } from "react";
import AdminHeader from "./AdminHeader";
import defaultProfilePic from "../../assets/pic.jpg";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";

function AdminDashBoard() {

  const email = localStorage.getItem("adminEmail");
  const location = useLocation();
  const navigate = useNavigate();

  const APIURL = `http://localhost:9090/admin/adminProfile/${email}`;

  const [adminData, setAdminData] = useState({ name: "", phone: "" });
  const [profilePic, setProfilePic] = useState(defaultProfilePic);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(APIURL);
        setAdminData(response.data);

        let imageUrl = defaultProfilePic;

        if (location.state?.imageURL) {
          imageUrl = location.state.imageURL;
        } else if (response.data.profilePic) {
          imageUrl = `http://localhost:9090/uploads/profileimages/${response.data.profilePic}`;
        }

        setProfilePic(imageUrl);

      } catch (error) {
        console.log("Error fetching admin data:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <>
      <AdminHeader />

      <div className="container mt-5" style={{ minHeight: "80vh" }}>

        {/* Welcome Section */}
        <div className="card border-0 shadow-lg rounded-4 p-4 mb-4 bg-primary text-white">

          <div className="d-flex align-items-center">

            <img
              src={profilePic}
              alt="profile"
              width="90"
              height="90"
              className="me-4"
              style={{ borderRadius: "50%", objectFit: "cover", border: "3px solid white" }}
            />

            <div>
              <h3 className="fw-bold mb-1">
                <i className="fas fa-user-shield me-2"></i>
                Welcome, {adminData.name}
              </h3>
              <p className="mb-0">
                Control your platform efficiently 🚀
              </p>
            </div>

          </div>

        </div>

        {/* Admin Info Cards */}
        <div className="row g-4 mb-4">

          <div className="col-md-4">
            <div className="card border-0 shadow-sm rounded-4 p-3 text-center">
              <i className="fas fa-envelope fa-2x text-primary mb-2"></i>
              <h6 className="text-muted">Email</h6>
              <h5>{email}</h5>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card border-0 shadow-sm rounded-4 p-3 text-center">
              <i className="fas fa-phone fa-2x text-success mb-2"></i>
              <h6 className="text-muted">Phone</h6>
              <h5>{adminData.phone}</h5>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card border-0 shadow-sm rounded-4 p-3 text-center">
              <i className="fas fa-user-cog fa-2x text-warning mb-2"></i>
              <h6 className="text-muted">Role</h6>
              <h5>Administrator</h5>
            </div>
          </div>

        </div>

        {/* Dashboard Features */}
        <div className="row text-center">

          <div className="col-md-3 mb-4">
            <div className="card border-0 shadow rounded-4 p-4">
              <i className="fas fa-users fa-2x text-primary mb-3"></i>
              <h5 className="fw-bold">Users</h5>
              <p className="text-muted small">Manage users</p>
              <button
                className="btn btn-outline-primary btn-sm"
                onClick={() => navigate("/allUsers")}
              >
                View
              </button>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card border-0 shadow rounded-4 p-4">
              <i className="fas fa-building fa-2x text-success mb-3"></i>
              <h5 className="fw-bold">Companies</h5>
              <p className="text-muted small">Manage companies</p>
              <button
                className="btn btn-outline-success btn-sm"
                onClick={() => navigate("/allCompanies")}
              >
                View
              </button>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card border-0 shadow rounded-4 p-4">
              <i className="fas fa-comments fa-2x text-warning mb-3"></i>
              <h5 className="fw-bold">Feedbacks</h5>
              <p className="text-muted small">User feedback</p>
              <button
                className="btn btn-outline-warning btn-sm"
                onClick={() => navigate("/allFeedbacks")}
              >
                View
              </button>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card border-0 shadow rounded-4 p-4">
              <i className="fas fa-address-book fa-2x text-danger mb-3"></i>
              <h5 className="fw-bold">Contacts</h5>
              <p className="text-muted small">Contact queries</p>
              <button
                className="btn btn-outline-danger btn-sm"
                onClick={() => navigate("/allContacts")}
              >
                View
              </button>
            </div>
          </div>

        </div>

      </div>
    </>
  );
}

export default AdminDashBoard;