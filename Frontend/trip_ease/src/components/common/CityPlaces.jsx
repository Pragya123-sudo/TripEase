import React, { useState } from "react";
import data from "./data.json";
import Header from "./Header";
import Footer from "./Footer";

export default function CityPlaces() {
  const [selectedCity, setSelectedCity] = useState("");

  const cities = data.map((item) => Object.keys(item)[0]);

  const getPlaces = () => {
    const cityObj = data.find((item) => item[selectedCity]);
    return cityObj ? Object.values(cityObj[selectedCity]) : [];
  };

  // ✅ FIXED IMAGES (NO SAME IMAGE ISSUE)
  const cityImages = {
    Delhi: "https://images.unsplash.com/photo-1587474260584-136574528ed5",
    Mumbai: "https://images.unsplash.com/photo-1566552881560-0be862a7c445",
    Jaipur: "https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    Agra: "https://images.unsplash.com/photo-1564507592333-c60657eea523",
    Lucknow: "https://images.unsplash.com/photo-1688287580970-70fe8e0f4bef?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  Kolkata: "https://images.unsplash.com/photo-1558431382-27e303142255", // Howrah Bridge
  Chennai: "https://media.istockphoto.com/id/1226340114/photo/puratchi-thalaivar-dr-mgr-central-railway-station-chennai-central-railway-station-india.jpg?s=1024x1024&w=is&k=20&c=EFcNG3Be3aIq9mwtnUYTGwhe37uz-y0I2UJPp8mHe7U=",
  Bangalore: "https://images.unsplash.com/photo-1697130383976-38f28c444292?q=80&w=726&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  Hyderabad: "https://plus.unsplash.com/premium_photo-1694475128245-999b1ae8a44e?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
  };

  return (
    <>
      <Header />

      {/* -------- DEFAULT VIEW -------- */}
      {!selectedCity && (
        <>
          {/* HERO BANNER */}
          <div className="main-hero">
            <div className="hero-content">
              <h1>Explore Incredible India</h1>
              <p>Choose a city and start your journey ✈️</p>
            </div>
          </div>

          {/* CITY SECTION */}
          <div className="container py-5">
            <h3 className="text-center mb-4 fw-bold">
              Choose Your Destination
            </h3>

            <div className="row g-4">
              {cities.map((city, index) => (
                <div className="col-md-4" key={index}>
                  <div
                    className="city-card shadow"
                    onClick={() => setSelectedCity(city)}
                  >
                    <img
                      src={
                        cityImages[city] ||
                        "https://images.unsplash.com/photo-1501785888041-af3ef285b470"
                      }
                      alt={city}
                    />
                    <div className="city-overlay">
                      <h4>{city}</h4>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* -------- SELECTED CITY VIEW -------- */}
      {selectedCity && (
        <>
          {/* CITY HERO */}
          <div
            className="city-hero"
            style={{
              backgroundImage: `url(${
                cityImages[selectedCity] ||
                "https://images.unsplash.com/photo-1501785888041-af3ef285b470"
              })`,
            }}
          >
            <h1>{selectedCity}</h1>
            <p>Top places to visit</p>
          </div>

          <div className="container py-5">
            <button
              className="btn btn-dark mb-4"
              onClick={() => setSelectedCity("")}
            >
              ← Back
            </button>

            <div className="row g-4">
              {getPlaces().map((place, index) => (
                <div className="col-md-4" key={index}>
                  <div className="place-card">
                    <img src={place.image} alt={place.name} />
                    <div className="p-3">
                      <h5 className="fw-bold">{place.name}</h5>
                      <p className="text-muted small">
                        {place.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      <Footer />

      {/* -------- CSS -------- */}
      <style>{`
        .main-hero {
          height: 70vh;
          background: url("https://images.unsplash.com/photo-1501785888041-af3ef285b470")
            center/cover no-repeat;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .main-hero::before {
          content: "";
          position: absolute;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.5);
        }

        .hero-content {
          position: relative;
          color: white;
          text-align: center;
        }

        .hero-content h1 {
          font-size: 3rem;
          font-weight: bold;
        }

        .city-card {
          position: relative;
          cursor: pointer;
          overflow: hidden;
          border-radius: 12px;
        }

        .city-card img {
          width: 100%;
          height: 250px;
          object-fit: cover;
          transition: 0.3s;
        }

        .city-card:hover img {
          transform: scale(1.1);
        }

        .city-overlay {
          position: absolute;
          bottom: 0;
          width: 100%;
          padding: 15px;
          background: rgba(0, 0, 0, 0.6);
          color: white;
        }

        .city-hero {
          height: 50vh;
          background-size: cover;
          background-position: center;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          color: white;
          text-align: center;
        }

        .place-card {
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 5px 15px rgba(0,0,0,0.2);
          transition: 0.3s;
          background: white;
        }

        .place-card img {
          width: 100%;
          height: 200px;
          object-fit: cover;
        }

        .place-card:hover {
          transform: translateY(-10px);
        }
      `}</style>
    </>
  );
}