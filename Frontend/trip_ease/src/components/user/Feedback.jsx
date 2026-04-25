import React, { useState, useEffect } from "react";
import UserHeader from "../user/UserHeader";
import "../../css/feedback.css";
import axios from "axios";
import Swal from "sweetalert2";

function Feedback() {

  const APIURL = "http://localhost:9090/user/feedback";

  const [data, setData] = useState({
    email: "",
    review: "",
    rating: 0
  });

  const [validate, setValidate] = useState(false);

  useEffect(() => {
    const email = localStorage.getItem("userEmail");
    if (email) {
      setData((prev) => ({
        ...prev,
        email: email
      }));
    }
  }, []);

  const fetchData = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  const handleRating = (value) => {
    setData({ ...data, rating: Number(value) }); // convert to number
  };

  const submitForm = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (!form.checkValidity() || data.rating === 0) {
      e.stopPropagation();
      if (data.rating === 0) {
        Swal.fire({
          title: "Rating Required!",
          text: "Please select a rating.",
          icon: "warning"
        });
      }
      setValidate(true);
      return;  
    }

    try {
      const serverResponse = await axios.post(APIURL, data);

      Swal.fire({
        title: "Feedback Status",
        text: serverResponse.data,
        icon: "success"
      });

      // Clear only review and rating (NOT email)
      setData((prev) => ({
        ...prev,
        review: "",
        rating: 0
      }));

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <UserHeader />

      <div className="feedback-wrapper">
        <div className="feedback-container shadow-lg">

          <h3 className="feedback-title">
            Share Your Experience ⭐
          </h3>

          <form
            noValidate
            onSubmit={submitForm}
            className={`needs-validation ${validate ? "was-validated" : ""}`}
          >

            {/* Email (Read Only) */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Email</label>
              <input
                type="email"
                className="form-control custom-input"
                name="email"
                value={data.email}
                readOnly
              />
            </div>

            {/* Review */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Your Review</label>
              <textarea
                className="form-control custom-input"
                rows="4"
                placeholder="Write your feedback here..."
                required
                name="review"
                value={data.review}
                onChange={fetchData}
              ></textarea>
              <div className="invalid-feedback">
                Review is required.
              </div>
            </div>

            {/* Rating */}
            <div className="mb-4 text-center">
              <label className="form-label fw-semibold d-block">
                Give Rating
              </label>

              {[1, 2, 3, 4, 5].map((star) => (
                <i
                  key={star}
                  className={`fa-star fa-2x mx-2 ${
                    data.rating >= star
                      ? "fa-solid text-warning"
                      : "fa-regular text-secondary"
                  }`}
                  onClick={() => handleRating(star)}
                  style={{ cursor: "pointer" }}
                ></i>
              ))}

              {data.rating === 0 && validate && (
                <div className="text-danger mt-2">
                  Rating is required.
                </div>
              )}
            </div>

            <button type="submit" className="btn feedback-btn w-100">
              Submit Feedback
            </button>

          </form>
        </div>
      </div>
    </>
  );
}

export default Feedback;