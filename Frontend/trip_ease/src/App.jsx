import Header from './components/common/Header'
import Footer from './components/common/Footer'
import heroImg from './assets/TripEaseHome.jpg'
function App() {

  return (
    <>
      <Header/>

      {/* HERO SECTION */}
      <div 
        style={{
          backgroundImage: `url(${heroImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "85vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          textAlign: "center"
        }}
      >
        <div style={{
          background: "rgba(0,0,0,0.45)",
          padding: "40px 60px",
          borderRadius: "12px"
        }}>
          <h1 style={{ fontSize: "3rem", fontWeight: "600", letterSpacing: "1px" }}>
            TripEase
          </h1>
          <p style={{ fontSize: "1.2rem", marginTop: "10px" }}>
            Redefining the Way You Travel
          </p>
        </div>
      </div>

      {/* FEATURES */}
      <div className="container mt-5">
        <h3 className="text-center mb-4" style={{ fontWeight: "600" }}>
          Why TripEase?
        </h3>

        <div className="row text-center">

          <div className="col-md-4 mb-4">
            <div className="p-4 shadow-sm rounded" style={{ background: "#f9f9f9" }}>
              <img src="https://img.icons8.com/fluency/64/beach.png" alt=""/>
              <h5 className="mt-3">Beautiful Destinations</h5>
              <p className="text-muted">Carefully selected places for perfect trips.</p>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="p-4 shadow-sm rounded" style={{ background: "#f9f9f9" }}>
              <img src="https://img.icons8.com/fluency/64/around-the-globe.png" alt=""/>
              <h5 className="mt-3">Easy Planning</h5>
              <p className="text-muted">Simple and smooth trip booking experience.</p>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="p-4 shadow-sm rounded" style={{ background: "#f9f9f9" }}>
              <img src="https://img.icons8.com/fluency/64/money.png" alt=""/>
              <h5 className="mt-3">Affordable</h5>
              <p className="text-muted">Best experiences at the best prices.</p>
            </div>
          </div>

        </div>
      </div>

      {/* DESTINATIONS */}
      <div className="container mt-5">
        <h3 className="text-center mb-4" style={{ fontWeight: "600" }}>
          Explore Destinations
        </h3>

        <div className="row">

          <div className="col-md-4 mb-4">
            <div className="rounded overflow-hidden shadow-sm">
              <img 
                src="https://images.unsplash.com/photo-1512343879784-a960bf40e7f2"
                style={{ width: "100%", height: "220px", objectFit: "cover" }}
                alt=""
              />
              <div className="p-3">
                <h6>Goa</h6>
                <p className="text-muted mb-0">Relaxing beaches & nightlife</p>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="rounded overflow-hidden shadow-sm">
              <img 
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4"
                style={{ width: "100%", height: "220px", objectFit: "cover" }}
                alt=""
              />
              <div className="p-3">
                <h6>Manali</h6>
                <p className="text-muted mb-0">Snowy mountains & calm views</p>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="rounded overflow-hidden shadow-sm">
              <img 
                src="https://images.unsplash.com/photo-1599661046289-e31897846e41"
                style={{ width: "100%", height: "220px", objectFit: "cover" }}
                alt=""
              />
              <div className="p-3">
                <h6>Jaipur</h6>
                <p className="text-muted mb-0">Royal heritage & culture</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* SIMPLE FOOT CTA */}
      <div 
        className="mt-5 text-center"
        style={{ padding: "40px", background: "#f1f7fb" }}
      >
        <h4 style={{ fontWeight: "500" }}>Start your journey with TripEase 🌍</h4>
      </div>

      <Footer/>
    </>
  )
}

export default App