import React from 'react'

function ContactDetail({ contactArray,deleteById }) {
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
                    Contact Details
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
                                <th scope="col">Name</th>
                                <th scope="col">Email</th>
                                <th scope="col">Phone</th>
                                <th scope="col">Question</th>
                                <th scope="col">Select</th>
                            </tr>
                        </thead>

                        <tbody>
                            {
                                contactArray.map((cobj,index) => {
                                    return (
                                        <tr 
                                            key={index}
                                            // key={cobj.id}
                                            style={{
                                                transition: "0.3s",
                                                fontSize: "14px"
                                            }}
                                            onMouseEnter={e => e.currentTarget.style.backgroundColor = "#f1f7ff"}
                                            onMouseLeave={e => e.currentTarget.style.backgroundColor = ""}
                                        >
                                            <td style={{ fontWeight: "600" }}>{cobj.id}</td>
                                            <td>{cobj.name}</td>
                                            <td style={{ color: "#0d6efd" }}>{cobj.email}</td>
                                            <td>{cobj.phone}</td>
                                            <td>{cobj.question}</td>
                                            <th><button className='btn btn-info' onClick={()=>{deleteById(cobj.id)}}>Delete</button></th>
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

export default ContactDetail