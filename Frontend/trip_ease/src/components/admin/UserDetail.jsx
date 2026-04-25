import React from 'react'

function UserDetail({ userArray }) {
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
          User Details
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
                <th scope="col">Email</th>
                <th scope="col">City</th>
                <th scope="col">Name</th>
                <th scope="col">Phone</th>
              </tr>
            </thead>

            <tbody>
              {
                userArray.map((uobj,index) => {
                  return (
                    <tr 
                      key={index}
                      // key={uobj.email}
                      style={{
                        transition: "0.3s",
                        fontSize: "14px"
                      }}
                      onMouseEnter={e => e.currentTarget.style.backgroundColor = "#f1f7ff"}
                      onMouseLeave={e => e.currentTarget.style.backgroundColor = ""}
                    >
                      <td style={{ color: "#0d6efd", fontWeight: "500" }}>
                        {uobj.email}
                      </td>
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
                          {uobj.city}
                        </span>
                      </td>
                      <td style={{ fontWeight: "600" }}>
                        {uobj.name}
                      </td>
                      <td>
                        {uobj.phone}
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

export default UserDetail