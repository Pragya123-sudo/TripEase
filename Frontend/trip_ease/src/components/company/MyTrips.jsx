import React, { useEffect, useState } from 'react'
import axios from 'axios'
import CompanyHeader from "../company/CompanyHeader"

function MyTrips() {

  const plannerEmail = localStorage.getItem("companyEmail")
  const [packages, setPackages] = useState([])

  const APIURL = `http://localhost:9090/company/viewPackages/${plannerEmail}`

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const response = await axios.get(APIURL)
        setPackages(response.data)
      } catch (error) {
        console.error("Error fetching trips:", error)
      }
    }

    if (plannerEmail) {
      fetchTrips()
    }
  }, [plannerEmail])

  return (
    <>
      <CompanyHeader />

      <div className="container mt-5">
        <div className="text-center mb-5">
          <h2 style={{ fontWeight: "700", color: "#0d6efd" }}>
            Explore Travel Packages ✈️
          </h2>
          <p style={{ color: "#6c757d" }}>
            Packages offered by <strong>{plannerEmail}</strong>
          </p>
        </div>

        <div className="row">
          {packages.length > 0 ? (
            packages.map((pkg, index) => {

              // 🔥 Expiry Logic
              const tripDate = pkg.date ? new Date(pkg.date) : null
              const today = new Date()
              const isExpired = tripDate && tripDate < today

              return (
                <div className="col-md-4 mb-4" key={index}>
                  <div className="card h-100 shadow" style={{ borderRadius: "20px" }}>

                    <div className="text-center mt-3">
                      <span className="badge bg-primary px-3 py-2">
                        ✨ Premium Package
                      </span>
                    </div>

                    <div className="card-body text-center">
                      <h5 className="fw-bold text-primary mb-3">
                        {pkg.tripName}
                      </h5>

                      {/* 🔥 STATUS */}
                      <h6 className="mb-2">
                        Status:
                        <span
                          className={`badge ms-2 ${
                            isExpired ? "bg-danger" : "bg-success"
                          }`}
                        >
                          {isExpired ? "Expired" : "Active"}
                        </span>
                      </h6>

                      <p>📍 <strong>{pkg.destination}</strong></p>

                      <p>⏳ {pkg.duration}</p>

                      <p>
                        📅 {
                          pkg.date
                            ? new Date(pkg.date).toLocaleDateString("en-IN")
                            : "N/A"
                        }
                      </p>

                      <h4 className="text-success">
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

export default MyTrips