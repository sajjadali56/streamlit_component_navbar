import React from "react"
import ReactDOM from "react-dom/client"
import "bootstrap/dist/css/bootstrap.min.css"
import NavbarTest from "./TestNavbar"  // use the test version

const testMenu = [
  { label: "Home", link: "#home" },
  { label: "About", link: "#about" },
  { label: "Services", link: "#services" },
  { label: "Portfolio", link: "#portfolio" },
  { label: "Contact", link: "#contact" },
  { label: "GitHub", link: "https://github.com", newTab: true },
]

const root = ReactDOM.createRoot(document.getElementById("root") as HTMLElement)
root.render(
  <React.StrictMode>
    <div style={{ minHeight: "200vh", background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}>
      <NavbarTest
        args={{
          logoUrl: "",
          menuItems: testMenu,
          backgroundColor: "rgba(255, 255, 255, 0.1)",
          textColor: "white",
          logoPosition: "left",
          hoverColor: "#ffd700",
          activeColor: "#ffd700",
          sticky: true,
          shadow: true,
        }}
      />
      
      {/* Add more content to test scrolling */}
      <div className="container mt-5 text-center text-white">
        <h1 className="display-4 mb-4">Welcome to Your Awesome Navbar!</h1>
        <p className="lead mb-4">This is a standalone test of your beautiful navbar component.</p>
        
        <div className="row mt-5">
          <div className="col-md-4 mb-4">
            <div className="card bg-dark text-white p-4 rounded-3">
              <h3>Responsive</h3>
              <p>Works perfectly on all devices</p>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card bg-dark text-white p-4 rounded-3">
              <h3>Animated</h3>
              <p>Smooth hover effects</p>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card bg-dark text-white p-4 rounded-3">
              <h3>Customizable</h3>
              <p>Easy to style and modify</p>
            </div>
          </div>
        </div>
        
        <div style={{ height: "1000px" }}></div>
        
        <div className="text-center mt-5">
          <h2>Scroll down to see the sticky effect!</h2>
        </div>
      </div>
    </div>
  </React.StrictMode>
)