import React, { useEffect, useState } from "react";
import CompanyHeader from "./CompanyHeader";
import axios from "axios";
import { useLocation } from "react-router-dom";
import defaultProfilePic from "../../assets/pic.jpg";

function CompanyDashboard() {

  const email = localStorage.getItem("companyEmail");
  const location = useLocation();

  const APIURL = `http://localhost:9090/company/companyProfile/${email}`;

  const [companyData, setCompanyData] = useState({
    name: "",
    companyname: "",
    phone: "",
    city: "",
    address: "",
    registrationnumber: ""
  });

  const [profilePic, setProfilePic] = useState(defaultProfilePic);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(APIURL);
        setCompanyData(res.data);

        let imageUrl = defaultProfilePic;

        if (location.state?.imageURL) {
          imageUrl = location.state.imageURL;
        } else if (res.data.profilePic) {
          imageUrl = `http://localhost:9090/uploads/companyprofileimages/${res.data.profilePic}`;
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
      <CompanyHeader />

      <div style={{ minHeight: "100vh", background: "#f5f7fb", padding: "20px" }}>
        <div className="container-fluid">

          <div className="row">

            {/* LEFT SIDEBAR */}
            <div className="col-md-3 mb-4">
              <div
                className="p-4 text-center h-100"
                style={{
                  background: "#fff",
                  borderRadius: "15px",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.08)"
                }}
              >
                <img
                  src={profilePic}
                  alt="company"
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

                <h5 className="fw-bold">{companyData.companyname}</h5>
                <p className="text-muted small">{email}</p>

                <hr />

                <p className="text-muted">Company Overview</p>
              </div>
            </div>

            {/* RIGHT CONTENT */}
            <div className="col-md-9">

              {/* WELCOME */}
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
                  Here is your company information overview.
                </p>
              </div>

              {/* INFO GRID */}
              <div className="row">

                <div className="col-md-6 mb-4">
                  <div className="p-4 bg-white rounded shadow-sm h-100">
                    <h6 className="text-muted">Company Name</h6>
                    <h5>{companyData.companyname}</h5>
                  </div>
                </div>

                <div className="col-md-6 mb-4">
                  <div className="p-4 bg-white rounded shadow-sm h-100">
                    <h6 className="text-muted">Phone</h6>
                    <h5>{companyData.phone}</h5>
                  </div>
                </div>

                <div className="col-md-6 mb-4">
                  <div className="p-4 bg-white rounded shadow-sm h-100">
                    <h6 className="text-muted">City</h6>
                    <h5>{companyData.city}</h5>
                  </div>
                </div>

                <div className="col-md-6 mb-4">
                  <div className="p-4 bg-white rounded shadow-sm h-100">
                    <h6 className="text-muted">Registration No.</h6>
                    <h5>{companyData.registrationnumber}</h5>
                  </div>
                </div>

              </div>

              {/* ACCOUNT DETAILS */}
              <div
                className="p-4"
                style={{
                  background: "#fff",
                  borderRadius: "15px",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.08)"
                }}
              >
                <h5 className="mb-3">Company Details</h5>
                <hr />

                <div className="row">

                  <div className="col-md-4">
                    <p className="text-muted mb-1">Owner Name</p>
                    <h6>{companyData.name}</h6>
                  </div>

                  <div className="col-md-4">
                    <p className="text-muted mb-1">Email</p>
                    <h6>{email}</h6>
                  </div>

                  <div className="col-md-4">
                    <p className="text-muted mb-1">City</p>
                    <h6>{companyData.city}</h6>
                  </div>

                  <div className="col-md-6 mt-3">
                    <p className="text-muted mb-1">Address</p>
                    <h6>{companyData.address}</h6>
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

export default CompanyDashboard;