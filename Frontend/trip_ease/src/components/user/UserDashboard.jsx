import React, { useEffect, useState } from "react";
import UserHeader from "../user/UserHeader";
import axios from "axios";
import { useLocation } from "react-router-dom";
import defaultProfilePic from "../../assets/pic.jpg";

function UserDashboard() {

  const email = localStorage.getItem("userEmail");
  const location = useLocation();

  const APIURL = `http://localhost:9090/user/userProfile/${email}`;

  const [userData, setUserData] = useState({ name: "", phone: "", city: "" });
  const [profilePic, setProfilePic] = useState(defaultProfilePic);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(APIURL);
        setUserData(res.data);

        let imageUrl = defaultProfilePic;

        if (location.state?.imageURL) {
          imageUrl = location.state.imageURL;
        } else if (res.data.profilePic) {
          imageUrl = `http://localhost:9090/uploads/userprofileimages/${res.data.profilePic}`;
        }

        setProfilePic(imageUrl);

      } catch (err) {
        console.log(err);
      }
    };

    fetchData();
  }, []);

  return (
    <>
      <UserHeader />

      <div style={{ minHeight: "100vh", background: "#f5f7fb", padding: "20px" }}>
        <div className="container-fluid">

          <div className="row">

            {/* LEFT SIDEBAR PROFILE */}
            <div className="col-md-3 mb-4">
              <div
                className="p-4 text-center h-100"
                style={{
                  background: "#fff",
                  borderRadius: "15px",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.08)"
                }}
              >
                {/* BIGGER PROFILE IMAGE */}
                <img
                  src={profilePic}
                  alt="profile"
                  width="170"
                  height="170"
                  style={{
                    borderRadius: "50%",
                    objectFit: "cover",
                    marginBottom: "15px",
                    border: "4px solid #fff",
                    boxShadow: "0 6px 20px rgba(0,0,0,0.2)"
                  }}
                />

                <h5 className="fw-bold">{userData.name}</h5>
                <p className="text-muted small">{email}</p>

                <hr />

                <p className="text-muted">Account Overview</p>
              </div>
            </div>

            {/* RIGHT MAIN CONTENT */}
            <div className="col-md-9">

              {/* WELCOME SECTION */}
              <div
                className="p-4 mb-4"
                style={{
                  background: "#fff",
                  borderRadius: "15px",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.08)"
                }}
              >
                <h4 className="fw-bold">Welcome back 👋</h4>
                <p className="text-muted">
                  Here is your personal information overview.
                </p>
              </div>

              {/* INFO GRID */}
              <div className="row">

                <div className="col-md-6 mb-4">
                  <div className="p-4 bg-white rounded shadow-sm h-100">
                    <h6 className="text-muted">Phone</h6>
                    <h5>{userData.phone}</h5>
                  </div>
                </div>

                <div className="col-md-6 mb-4">
                  <div className="p-4 bg-white rounded shadow-sm h-100">
                    <h6 className="text-muted">City</h6>
                    <h5>{userData.city}</h5>
                  </div>
                </div>

              </div>

              {/* ACCOUNT DETAILS (REPLACED SECTION) */}
              <div
                className="p-4"
                style={{
                  background: "#fff",
                  borderRadius: "15px",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.08)"
                }}
              >
                <h5 className="mb-3">Account Details</h5>
                <hr />

                <div className="row">
                  <div className="col-md-4">
                    <p className="text-muted mb-1">Full Name</p>
                    <h6>{userData.name}</h6>
                  </div>

                  <div className="col-md-4">
                    <p className="text-muted mb-1">Email</p>
                    <h6>{email}</h6>
                  </div>

                  <div className="col-md-4">
                    <p className="text-muted mb-1">City</p>
                    <h6>{userData.city}</h6>
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>
      </div>
    </>
  );
}

export default UserDashboard;