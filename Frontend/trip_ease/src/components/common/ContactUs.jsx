import React, { useState } from "react";
import axios from "axios";
import Header from "./Header";
import Footer from "./Footer";
import "../../css/contactus.css";
import Swal from "sweetalert2";

function ContactUs() {

  const APIURL = "http://localhost:9090/common/addContact";

  const [data, setData] = useState({
    name: "",
    email: "",
    phone: "",
    question: ""
  });

  const [validate, setValidate] = useState(false);

  const fetchData = (e) => {

    const { name, value } = e.target;

    const alphaRegex = /^[A-Za-z\s]*$/;
    const numberRegex = /^[0-9]*$/;

    // Name validation
    if (name === "name" && !alphaRegex.test(value)) {
      Swal.fire({
        title: "Format Error!",
        text: "Only alphabets are allowed",
        icon: "error"
      });
      return;
    }

    // Phone digits validation
    if (name === "phone" && !numberRegex.test(value)) {
      Swal.fire({
        title: "Format Error!",
        text: "Only digits are allowed",
        icon: "error"
      });
      return;
    }

    // Prevent more than 10 digits
    if (name === "phone" && value.length > 10) {
      return;
    }

    setData({ ...data, [name]: value });
  };

  const submitForm = async (e) => {

    e.preventDefault();
    const form = e.currentTarget;

    // Check required fields first
    if (!form.checkValidity()) {
      e.stopPropagation();
      setValidate(true);
      return;
    }

    setValidate(true);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Email validation
    if (!emailRegex.test(data.email)) {
      Swal.fire({
        title: "Invalid Email",
        text: "Please enter a valid email address",
        icon: "error"
      });
      return;
    }

    // Phone validation
    if (data.phone.length !== 10) {
      Swal.fire({
        title: "Invalid Phone",
        text: "Phone number must be exactly 10 digits",
        icon: "error"
      });
      return;
    }

    try {

      const serverResponse = await axios.post(APIURL, data);

      Swal.fire({
        title: "Contact Status",
        text: serverResponse.data,
        icon: "success"
      });

      setData({
        name: "",
        email: "",
        phone: "",
        question: ""
      });

      setValidate(false);

    } catch (error) {

      console.log(error);

      Swal.fire({
        title: "Error",
        text: "Something went wrong!",
        icon: "error"
      });

    }
  };

  return (
    <>
      <Header />

      <div className="contact-wrapper">

        <h3 className="contact-heading">
          Have questions? Let’s plan your next adventure together ✈️
        </h3>

        <div className="contact-container shadow-lg">

          {/* Left Image */}
          <div className="contact-left">
            <img src="./digital-environment.png" alt="Contact" />
          </div>

          {/* Right Form */}
          <div className="contact-right">
            <h4 className="form-title">
              Message Us & Explore More
            </h4>

            <form
              noValidate
              onSubmit={submitForm}
              className={`needs-validation ${validate ? "was-validated" : ""}`}
            >

              {/* Name */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Full Name</label>
                <input
                  type="text"
                  className="form-control custom-input"
                  placeholder="Enter your name"
                  required
                  name="name"
                  value={data.name}
                  onChange={fetchData}
                />
                <div className="invalid-feedback">
                  Name Required.
                </div>
              </div>

              {/* Email */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Email Address</label>
                <input
                  type="email"
                  className="form-control custom-input"
                  placeholder="Enter your email"
                  required
                  name="email"
                  value={data.email}
                  onChange={fetchData}
                />
                <div className="invalid-feedback">
                  Email Required.
                </div>
              </div>

              {/* Phone */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Phone Number</label>
                <input
                  type="text"
                  className="form-control custom-input"
                  placeholder="Enter your phone number"
                  required
                  name="phone"
                  value={data.phone}
                  onChange={fetchData}
                  maxLength="10"
                />
                <div className="invalid-feedback">
                  Phone must be exactly 10 digits.
                </div>
              </div>

              {/* Message */}
              <div className="mb-4">
                <label className="form-label fw-semibold">Your Message</label>
                <textarea
                  className="form-control custom-input"
                  rows="4"
                  placeholder="Write your question here..."
                  required
                  name="question"
                  value={data.question}
                  onChange={fetchData}
                ></textarea>
                <div className="invalid-feedback">
                  Message Required.
                </div>
              </div>

              <button type="submit" className="btn contact-btn w-100">
                Send Message
              </button>

            </form>
          </div>
        </div>

        {/* Map Section */}
        <div className="map-section shadow-sm">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.256979065304!2d80.93354417450313!3d26.863575362202198!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfd99491cd3df%3A0xef84c13754ef7e48!2sUniversity%20of%20Lucknow!5e0!3m2!1sen!2sin!4v1770980706560!5m2!1sen!2sin"
            style={{ border: "0", width: "100%", height: "300px" }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="location"
          ></iframe>
        </div>

      </div>

      <Footer />
    </>
  );
}

export default ContactUs;