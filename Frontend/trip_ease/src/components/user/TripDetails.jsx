import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import UserHeader from "../user/UserHeader";

function TripDetails() {
  const { emailId } = useParams()
  const [packages, setPackages] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const APIURL = `http://localhost:9090/user/showTrips/${emailId}`
        const response = await axios.get(APIURL)
        setPackages(response.data)
      } catch (error) {
        console.error(error)
      }
    }

    fetchTrips()
  }, [emailId])

  const userTrips = (id, plannerEmail) => {
    navigate(`/bookTrips/${id}/${plannerEmail}`)
  }

  return (
    <>
      <UserHeader />

      <div className="container mt-5">
        {/* Header */}
        <div className="text-center mb-5">
          <h2 style={{ fontWeight: "700", color: "#0d6efd" }}>
            Explore Travel Packages ✈️
          </h2>
          <p style={{ color: "#6c757d" }}>
            Packages offered by <strong>{emailId}</strong>
          </p>
        </div>

        {/* Cards */}
        <div className="row">
          {packages.length > 0 ? (
            packages.map((pkg, index) => {

              // 🔥 Expiry Logic
              const tripDate = pkg.date ? new Date(pkg.date) : null
              const today = new Date()
              const isExpired = tripDate && tripDate < today

              return (
                <div className="col-md-4 mb-4" key={index}>
                  <div
                    className="card h-100"
                    style={{
                      borderRadius: "20px",
                      border: "none",
                      boxShadow: "0 12px 30px rgba(0,0,0,0.1)",
                      transition: "all 0.3s ease",
                      background: "linear-gradient(135deg, #f8f9fa, #ffffff)"
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.transform = "translateY(-8px)"
                      e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.15)"
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.transform = "translateY(0)"
                      e.currentTarget.style.boxShadow = "0 12px 30px rgba(0,0,0,0.1)"
                    }}
                  >

                    {/* Badge */}
                    <div className="text-center mt-3">
                      <span
                        style={{
                          background: "#0d6efd",
                          color: "white",
                          padding: "6px 15px",
                          borderRadius: "20px",
                          fontSize: "12px",
                          fontWeight: "600"
                        }}
                      >
                        ✨ Premium Package
                      </span>
                    </div>

                    {/* Body */}
                    <div className="card-body text-center">
                      <h5 className="fw-bold text-primary mb-3">
                        {pkg.tripName}
                      </h5>

                      {/* 🔥 UPDATED STATUS */}
                      <h6 className="mb-2">
                        Status:{" "}
                        <span
                          className={`badge ${
                            isExpired ? "bg-danger" : "bg-success"
                          }`}
                        >
                          {isExpired ? "Expired" : "Active"}
                        </span>
                      </h6>

                      <p>📍 <strong>{pkg.destination}</strong></p>

                      <p>⏳ {pkg.duration} Trip</p>

                      <p>
                        📅 {
                          pkg.date
                            ? new Date(pkg.date).toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "short",
                                year: "numeric"
                              })
                            : "N/A"
                        }
                      </p>

                      <h4 className="text-success mb-3">
                        ₹{pkg.chargeperperson} / Person
                      </h4>

                      <p style={{ fontSize: "14px", color: "#555" }}>
                        {pkg.description}
                      </p>

                      {/* 🔥 Expired Message */}
                      {isExpired && (
                        <p style={{ color: "red", fontWeight: "500" }}>
                          Booking Closed ❌
                        </p>
                      )}
                    </div>

                    {/* Footer */}
                    <div
                      className="card-footer bg-white border-0 text-center pb-4"
                      style={{
                        display: "flex",
                        justifyContent: "center",
                        gap: "12px",
                        flexWrap: "wrap"
                      }}
                    >
                      <button
                        onClick={() => userTrips(pkg.id, pkg.plannerEmail)}
                        disabled={isExpired}   // 🔥 disable button if expired
                        style={{
                          padding: "10px 20px",
                          borderRadius: "30px",
                          background: isExpired
                            ? "#6c757d"
                            : "linear-gradient(90deg, #0d6efd, #4dabf7)",
                          color: "white",
                          fontWeight: "600",
                          boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                          transition: "all 0.3s ease",
                          cursor: isExpired ? "not-allowed" : "pointer"
                        }}
                      >
                        {isExpired ? "❌ Not Available" : "✈️ Book Now"}
                      </button>
                    </div>

                  </div>
                </div>
              )
            })
          ) : (
            <div className="text-center">
              <h5>No Packages Found 😔</h5>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default TripDetails