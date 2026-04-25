import React, { useState, useEffect } from "react";
import CompanyHeader from "../company/CompanyHeader";
import axios from "axios";
import Swal from "sweetalert2";

function TripPackages() {

  const APIURL = "http://localhost:9090/company/addTrip";

  const [data, setData] = useState({
    planner_email: "",
    trip_name: "",
    duration: "",
    destination: "",
    description: "",
    trip_date: "",
    chargeper_person: "",
    trip_status: "active"
  });

  const [validate, setValidate] = useState(false);

  useEffect(() => {
    const email = localStorage.getItem("companyEmail");
    if (email) {
      setData((prev) => ({
        ...prev,
        planner_email: email
      }));
    }
  }, []);

  const fetchData = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  const submitForm = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (!form.checkValidity()) {
      e.stopPropagation();
      setValidate(true);
      return;
    }

    try {
      // ✅ Match backend field names exactly
      const updatedData = {
        plannerEmail: data.planner_email,
        tripName: data.trip_name,
        destination: data.destination,
        duration: data.duration,
        chargeperperson: data.chargeper_person,
        description: data.description,
        date: data.trip_date,
        tripStatus: data.trip_status
      };

      console.log("Sending:", updatedData);

      await axios.post(APIURL, updatedData);

      Swal.fire({
        title: "Success",
        text: "Trip Package Created Successfully!",
        icon: "success"
      });

      // Reset form (keep email)
      setData((prev) => ({
        ...prev,
        trip_name: "",
        duration: "",
        destination: "",
        description: "",
        trip_date: "",
        chargeper_person: ""
      }));

      setValidate(false);

    } catch (error) {
      console.log("ERROR:", error.response?.data || error.message);

      Swal.fire({
        title: "Error",
        text: error.response?.data?.message || "Something went wrong",
        icon: "error"
      });
    }
  };

  return (
    <>
      <CompanyHeader />

      <div className="container mt-5 mb-5">
        <div className="card shadow-lg border-0">
          <div className="row g-0">

            {/* LEFT IMAGE */}
            <div className="col-md-5 d-none d-md-block">
              <img
                src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800"
                alt="travel"
                className="img-fluid h-100"
                style={{ objectFit: "cover" }}
              />
            </div>

            {/* RIGHT FORM */}
            <div className="col-md-7 p-4">

              <h3 className="text-center fw-bold mb-4">
                Create Trip Package ✈️
              </h3>

              <form
                noValidate
                onSubmit={submitForm}
                className={`${validate ? "was-validated" : ""}`}
              >

                {/* Email */}
                <div className="mb-3">
                  <label className="form-label">Company Email</label>
                  <input
                    type="email"
                    className="form-control"
                    value={data.planner_email}
                    readOnly
                  />
                </div>

                <div className="row">

                  {/* Trip Name */}
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Trip Name</label>
                    <input
                      type="text"
                      className="form-control"
                      name="trip_name"
                      required
                      value={data.trip_name}
                      onChange={fetchData}
                    />
                    <div className="invalid-feedback">Trip name required</div>
                  </div>

                  {/* Destination */}
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Destination</label>
                    <input
                      type="text"
                      className="form-control"
                      name="destination"
                      required
                      value={data.destination}
                      onChange={fetchData}
                    />
                    <div className="invalid-feedback">Destination required</div>
                  </div>

                  {/* Duration */}
                  <div className="col-md-4 mb-3">
                    <label className="form-label">Duration (Days)</label>
                    <input
                      type="text"
                      className="form-control"
                      name="duration"
                      required
                      value={data.duration}
                      onChange={fetchData}
                    />
                    <div className="invalid-feedback">Duration required</div>
                  </div>

                  {/* Trip Date */}
                  <div className="col-md-4 mb-3">
                    <label className="form-label">Trip Date</label>
                    <input
                      type="date"
                      className="form-control"
                      name="trip_date"
                      required
                      value={data.trip_date}
                      onChange={fetchData}
                    />
                    <div className="invalid-feedback">Trip date required</div>
                  </div>

                  {/* Charges */}
                  <div className="col-md-4 mb-3">
                    <label className="form-label">Charge / Person (Rs.)</label>
                    <input
                      type="text"
                      className="form-control"
                      name="chargeper_person"
                      required
                      value={data.chargeper_person}
                      onChange={fetchData}
                    />
                    <div className="invalid-feedback">Cost required</div>
                  </div>

                </div>

                {/* Description */}
                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    name="description"
                    required
                    value={data.description}
                    onChange={fetchData}
                  ></textarea>
                  <div className="invalid-feedback">Description required</div>
                </div>

                <button type="submit" className="btn btn-primary w-100 fw-bold">
                  Add Trip Package 🚀
                </button>

              </form>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}

export default TripPackages;