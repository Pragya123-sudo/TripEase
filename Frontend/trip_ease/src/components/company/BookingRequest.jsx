import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import CompanyHeader from "./CompanyHeader";

function BookingRequest() {

  const travelPlannerEmail = localStorage.getItem("companyEmail");  
  const APIURL = `http://localhost:9090/company/bookedTripDetails/${travelPlannerEmail}`;
  const UPDATEURL = "http://localhost:9090/company/updateBookingStatus";

  const [bookings, setBookings] = useState([]);

  // Fetch bookings
  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await axios.get(APIURL);
        setBookings(response.data || []); // ✅ handle empty safely
      } catch (error) {
        // ❌ Do NOT show error for 404 (no data case)
        if (error.response && error.response.status === 404) {
          setBookings([]);
        } else {
          Swal.fire("Error", "Unable to fetch booking requests", "error");
        }
      }
    };
    fetchBookings();
  }, [APIURL]);

  // Update status
  const updateStatus = async (bookingId, newStatus) => {

    if (!bookingId) return;

    try {
      await axios.put(`${UPDATEURL}/${bookingId}`, {
        bookingStatus: newStatus
      });

      setBookings(prev =>
        prev.map(b =>
          b.bookingId === bookingId
            ? { ...b, bookingStatus: newStatus }
            : b
        )
      );

      Swal.fire("Success", `Booking marked as ${newStatus}`, "success");

    } catch (error) {
      Swal.fire("Error", "Update failed", "error");
    }
  };

  return (
    <>
      <CompanyHeader />

      <div 
        className="container mt-4"
        style={{
          background: "#ffffff",
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.08)"
        }}
      >
        <h3 
          className="text-center mb-4"
          style={{
            fontWeight: "700",
            color: "#0d6efd",
            letterSpacing: "1px"
          }}
        >
          Booking Request Dashboard
        </h3>

        <div className="table-responsive">
          <table 
            className="table table-hover align-middle text-center"
            style={{
              borderRadius: "10px",
              overflow: "hidden"
            }}
          >
            <thead>
              <tr 
                style={{
                  background: "linear-gradient(90deg, #0d6efd, #4dabf7)",
                  color: "white",
                  fontSize: "15px"
                }}
              >
                <th>User</th>
                <th>WhatsApp</th>
                <th>Trip</th>
                <th>User Message</th>
                <th>Persons</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {bookings.length === 0 ? (
                <tr>
                  <td colSpan="8" className="text-center text-muted">
                    No booking requests found
                  </td>
                </tr>
              ) : (
                bookings.map((booking, index) => (
                  <tr
                    key={booking.bookingId || index}
                    style={{
                      transition: "0.3s",
                      fontSize: "14px"
                    }}
                    onMouseEnter={e => e.currentTarget.style.backgroundColor = "#f1f7ff"}
                    onMouseLeave={e => e.currentTarget.style.backgroundColor = ""}
                  >
                    <td style={{ fontWeight: "600" }}>{booking.userName}</td>

                    <td>
                      <a
                        href={`https://wa.me/+91${booking.whatsappNo}`}
                        target="_blank"
                        rel="noreferrer"
                        style={{ color: "#0d6efd", fontWeight: "500" }}
                      >
                        {booking.whatsappNo}
                      </a>
                    </td>

                    <td style={{ color: "#0d6efd", fontWeight: "600" }}>
                      {booking.tripName}
                    </td>

                    <td>{booking.userMessage}</td>

                    <td>{booking.totalPerson}</td>

                    <td>
                      {booking.bookingRequestDate
                        ? new Date(booking.bookingRequestDate).toLocaleDateString()
                        : "N/A"}
                    </td>

                    <td>
                      <span
                        className={`badge ${
                          booking.bookingStatus === "Accepted"
                            ? "bg-success"
                            : booking.bookingStatus === "Rejected"
                            ? "bg-danger"
                            : "bg-warning text-dark"
                        }`}
                      >
                        {booking.bookingStatus}
                      </span>
                    </td>

                    <td>
                      <button
                        className="btn btn-success btn-sm me-1"
                        onClick={() => updateStatus(booking.bookingId, "Accepted")}
                      >
                        Accept
                      </button>

                      <button
                        className="btn btn-danger btn-sm me-1"
                        onClick={() => updateStatus(booking.bookingId, "Rejected")}
                      >
                        Reject
                      </button>

                      <button
                        className="btn btn-warning btn-sm"
                        onClick={() => updateStatus(booking.bookingId, "Pending")}
                      >
                        Pending
                      </button>
                    </td>

                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default BookingRequest;