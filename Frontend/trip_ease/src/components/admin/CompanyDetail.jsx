import React from 'react'
import axios from 'axios'
import Swal from 'sweetalert2'

function CompanyDetail({ companyArray, refreshData }) {

  // function for company approval
  const updateStatus = async (email) => {
    try {
      const APIURL = `http://localhost:9090/admin/authenticatePlanner/${email}`
      await axios.put(APIURL)

      Swal.fire({
        title: "Approved!",
        text: "Planner Approved Successfully ✅",
        icon: "success",
        confirmButtonColor: "#0d6efd"
      })

      if (refreshData) {
        refreshData()
      }

    } catch (error) {
      console.error(error)

      Swal.fire({
        title: "Error!",
        text: "Error while approving planner ❌",
        icon: "error",
        confirmButtonColor: "#dc3545"
      })
    }
  }

  return (
    <>
      <div 
        className="container mt-3"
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
          Company Details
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
                <th>Email</th>
                <th>Name</th>
                <th>Company Name</th>
                <th>Phone</th>
                <th>City</th>
                <th>Address</th>
                <th>Registration No.</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {
                companyArray.map((cobj) => {
                  return (
                    <tr 
                      key={cobj.email}   // ✅ better key
                      style={{
                        transition: "0.3s",
                        fontSize: "14px"
                      }}
                      onMouseEnter={e => e.currentTarget.style.backgroundColor = "#f1f7ff"}
                      onMouseLeave={e => e.currentTarget.style.backgroundColor = ""}
                    >
                      <td style={{ color: "#0d6efd", fontWeight: "500" }}>
                        {cobj.email}
                      </td>
                      <td style={{ fontWeight: "600" }}>
                        {cobj.name}
                      </td>
                      <td style={{ fontWeight: "600" }}>
                        {cobj.companyname}
                      </td>
                      <td>{cobj.phone}</td>

                      <td>
                        <span 
                          style={{
                            backgroundColor: "#e7f1ff",
                            padding: "5px 12px",
                            borderRadius: "20px",
                            fontSize: "13px",
                            fontWeight: "500",
                            color: "#0d6efd"
                          }}
                        >
                          {cobj.city}
                        </span>
                      </td>

                      <td>{cobj.address}</td>
                      <td>{cobj.registrationnumber}</td>

                      <td>
                        <button 
                          className='btn btn-success'
                          onClick={() => updateStatus(cobj.email)}
                        >
                          Approve
                        </button>
                      </td>
                    </tr>
                  )
                })
              }
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

export default CompanyDetail