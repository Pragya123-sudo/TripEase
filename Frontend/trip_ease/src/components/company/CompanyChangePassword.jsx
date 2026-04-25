import React, { useState } from "react";
import axios from "axios";
import CompanyHeader from "../company/CompanyHeader";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function CompanyChangePassword() {

  const email = localStorage.getItem("companyEmail");
  const APIURL = `http://localhost:9090/company/updatePassword/${email}`;

  const [passwordData, setPasswordData] = useState({
    oldpass: "",
    newpass: "",
    confirmpass: ""
  });

  // password visibility states
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleChange = (e) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (passwordData.newpass !== passwordData.confirmpass) {
      toast.error("New Password and Confirm Password must match");
      return;
    }

    axios.patch(APIURL, passwordData)
      .then((response) => {
        if (response.data === "success") {
          toast.success("Password Updated Successfully");
          setPasswordData({
            oldpass: "",
            newpass: "",
            confirmpass: ""
          });
        } else {
          toast.error("Old Password Incorrect");
        }
      })
      .catch(() => {
        toast.error("Something went wrong");
      });
  };

  return (
    <>
      <CompanyHeader />

      <div className="container mt-5 d-flex justify-content-center">
        <div
          className="shadow p-4 rounded"
          style={{
            width: "420px",
            background: "linear-gradient(135deg,#4facfe,#00f2fe)"
          }}
        >
          <h3 className="text-center text-white mb-4">
            Change Password
          </h3>

          <form onSubmit={handleSubmit}>

            {/* Old Password */}
            <div className="mb-3 position-relative">
              <label className="form-label text-white">Old Password</label>
              <input
                type={showOld ? "text" : "password"}
                className="form-control"
                name="oldpass"
                value={passwordData.oldpass}
                onChange={handleChange}
                required
              />
              <i
                className={`fa-solid ${showOld ? "fa-eye-slash" : "fa-eye"}`}
                onClick={() => setShowOld(!showOld)}
                style={{
                  position: "absolute",
                  right: "10px",
                  top: "38px",
                  cursor: "pointer"
                }}
              ></i>
            </div>

            {/* New Password */}
            <div className="mb-3 position-relative">
              <label className="form-label text-white">New Password</label>
              <input
                type={showNew ? "text" : "password"}
                className="form-control"
                name="newpass"
                value={passwordData.newpass}
                onChange={handleChange}
                required
              />
              <i
                className={`fa-solid ${showNew ? "fa-eye-slash" : "fa-eye"}`}
                onClick={() => setShowNew(!showNew)}
                style={{
                  position: "absolute",
                  right: "10px",
                  top: "38px",
                  cursor: "pointer"
                }}
              ></i>
            </div>

            {/* Confirm Password */}
            <div className="mb-3 position-relative">
              <label className="form-label text-white">Confirm Password</label>
              <input
                type={showConfirm ? "text" : "password"}
                className="form-control"
                name="confirmpass"
                value={passwordData.confirmpass}
                onChange={handleChange}
                required
              />
              <i
                className={`fa-solid ${showConfirm ? "fa-eye-slash" : "fa-eye"}`}
                onClick={() => setShowConfirm(!showConfirm)}
                style={{
                  position: "absolute",
                  right: "10px",
                  top: "38px",
                  cursor: "pointer"
                }}
              ></i>
            </div>

            <button className="btn btn-dark w-100">
              Update Password
            </button>

          </form>
        </div>
      </div>

      <ToastContainer />
    </>
  );
}

export default CompanyChangePassword;