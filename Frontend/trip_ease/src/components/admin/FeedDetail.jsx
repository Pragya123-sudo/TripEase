import React from 'react'


function FeedDetail({ feedArray,deleteById }) {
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
          Feedback Details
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
                <th scope="col">S.No.</th>
                <th scope="col">Email</th>
                <th scope="col">Rating</th>
                <th scope="col">Review</th>
                <th scope="col">Select</th>
              </tr>
            </thead>

            <tbody>
              {
                feedArray.map((fobj,index) => {
                  return (
                    <tr 
                      key={index}
                      // key={fobj.id}
                      style={{
                        transition: "0.3s",
                        fontSize: "14px"
                      }}
                      onMouseEnter={e => e.currentTarget.style.backgroundColor = "#f1f7ff"}
                      onMouseLeave={e => e.currentTarget.style.backgroundColor = ""}
                    >
                      <td style={{ fontWeight: "600" }}>{fobj.id}</td>
                      <td style={{ color: "#0d6efd" }}>{fobj.email}</td>
                      <td>
                        <span 
                          style={{
                            backgroundColor: "#e7f1ff",
                            padding: "5px 10px",
                            borderRadius: "20px",
                            fontWeight: "600",
                            color: "#0d6efd"
                          }}
                        >
                          ⭐ {fobj.rating}
                        </span>
                      </td>
                      <td>{fobj.review}</td>
                      <th><button className='btn btn-info' onClick={()=>{deleteById(fobj.id)}}>Delete</button></th>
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

export default FeedDetail