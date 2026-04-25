import React from 'react'
import '../../css/about_us.css'
import Header from './Header'
import Footer from './Footer'
function AboutUs() {
  return (
    <>
    <Header/>
        <div className='main-div'>
            <div className="about-container">
        <div className="about-hero text-center">
          <h1>About TripEase</h1>
          <p>
            Your trusted travel partner for seamless journeys, curated
            destinations, and unforgettable experiences.
          </p>
        </div>

        <div className="container py-5">
          <div className="row g-4">

            {/* Mission */}
            <div className="col-md-4">
              <div className="about-card mission-card">
                <h3>🌍 Our Mission</h3>
                <p>
                  To simplify travel planning by providing reliable booking
                  services, personalized trip experiences, and affordable
                  travel solutions for everyone.
                </p>
              </div>
            </div>

            {/* Vision */}
            <div className="col-md-4">
              <div className="about-card vision-card">
                <h3>🚀 Our Vision</h3>
                <p>
                  To become the most trusted and innovative travel platform
                  that connects people with destinations worldwide, making
                  travel accessible and enjoyable.
                </p>
              </div>
            </div>

            {/* Goals */}
            <div className="col-md-4">
              <div className="about-card goal-card">
                <h3>🎯 Our Goals</h3>
                <ul>
                  <li>Provide seamless booking experience</li>
                  <li>Offer best price guarantees</li>
                  <li>Ensure 24/7 customer support</li>
                  <li>Promote sustainable tourism</li>
                </ul>
              </div>
            </div>

          </div>
        </div>

        {/* Why Choose Us Section */}
        <div className="why-choose-section text-center py-5">
          <h2>Why Choose TripEase?</h2>
          <div className="container mt-4">
            <div className="row">
              <div className="col-md-3">
                <h5>✈ Easy Booking</h5>
                <p>Quick and secure travel reservations.</p>
              </div>
              <div className="col-md-3">
                <h5>🏨 Best Hotels</h5>
                <p>Handpicked stays for comfort & luxury.</p>
              </div>
              <div className="col-md-3">
                <h5>🌴 Top Destinations</h5>
                <p>Curated locations for every traveler.</p>
              </div>
              <div className="col-md-3">
                <h5>💬 24/7 Support</h5>
                <p>We are here anytime you need us.</p>
              </div>
            </div>
          </div>
        </div>

      </div>
        </div>
    <Footer/>
    </>
  )
}

export default AboutUs