// import React, { useEffect, useState } from "react"
// import {
//   Streamlit,
//   withStreamlitConnection,
//   ComponentProps,
// } from "streamlit-component-lib"
// import "bootstrap/dist/css/bootstrap.min.css"

// interface MenuItem {
//   label: string
//   link: string
//   newTab?: boolean
// }

// function Navbar({ args }: ComponentProps) {
//   const {
//     logoUrl,
//     menuItems = [],
//     customClasses,
//     customStyles,
//     backgroundColor,
//     textColor,
//     logoPosition = "left", // optional user control
//   } = args

//   const [expanded, setExpanded] = useState(false)

//   useEffect(() => {
//     Streamlit.setFrameHeight()
//   }, [expanded])

//   // const themeClass = backgroundColor
//   //   ? backgroundColor.toLowerCase().includes("light")
//   //     ? "navbar-light"
//   //     : "navbar-dark"
//   //   : "navbar-dark"

//   const navbarClass =
//     customClasses?.container ||
//     `navbar navbar-expand-lg shadow-sm`

//   // const navbarClass =`navbar navbar-expand-lg shadow-sm ${customClasses?.container}`;

//   const linkClass = customClasses?.link || "nav-link fw-medium mx-2"

//   const navbarStyle: React.CSSProperties = {
//     backgroundColor: backgroundColor || "#0d6efd",
//     ...(customStyles?.container || {}),
//   }

//   const textStyle: React.CSSProperties = {
//     color: textColor || "white",
//   }

//   return (
//     <nav className={navbarClass} style={navbarStyle}>
//       <div className="container-fluid d-flex align-items-center">
//         {/* Logo (left or right based on user preference) */}
//         {/* {logoPosition === "left" && (
//           <a className="navbar-brand d-flex align-items-center" href="#">
//             {logoUrl ? (
//               <img src={logoUrl} alt="logo" height="36" className="me-2" />
//             ) : (
//               <strong style={textStyle}>LOGO</strong>
//             )}
//           </a>
//         )} */}

//         {/* Toggler (for mobile) */}
//         <button
//           className="navbar-toggler"
//           type="button"
//           onClick={() => setExpanded(!expanded)}
//           aria-controls="navbarNav"
//           aria-expanded={expanded}
//           aria-label="Toggle navigation"
//         >
//           <span className="navbar-toggler-icon"></span>
//         </button>

//         {/* Collapsible Menu */}
//         <div
//           className={`collapse navbar-collapse justify-content-${
//             logoPosition === "left" ? "end" : "start"
//           } ${expanded ? "show" : ""}`}
//           id="navbarNav"
//         >
//           <ul className="navbar-nav mb-2 mb-lg-0">
//             {menuItems.map((item: MenuItem, i: number) => (
//               <li key={i} className="nav-item">
//                 <a
//                   className={linkClass}
//                   style={textStyle}
//                   href={item.link}
//                   target={item.newTab ? "_blank" : "_self"}
//                   rel="noreferrer"
//                 >
//                   {item.label}
//                 </a>
//               </li>
//             ))}
//           </ul>
//         </div>

//         {/* Optional: logo on right side */}
//         {logoPosition === "right" && (
//           <a
//             className="navbar-brand d-flex align-items-center ms-auto"
//             href="#"
//           >
//             {logoUrl ? (
//               <img src={logoUrl} alt="logo" height="36" className="ms-2" />
//             ) : (
//               <strong style={textStyle}>LOGO</strong>
//             )}
//           </a>
//         )}
//       </div>
//     </nav>
//   )
// }

// export default withStreamlitConnection(Navbar)


import React, { useEffect, useState } from "react"
import {
  Streamlit,
  withStreamlitConnection,
  ComponentProps,
} from "streamlit-component-lib"
import "bootstrap/dist/css/bootstrap.min.css"

interface MenuItem {
  label: string
  link: string
  newTab?: boolean
  icon?: string
}

export function Navbar({ args }: ComponentProps) {
  const {
    logoUrl,
    menuItems = [],
    customClasses,
    customStyles,
    backgroundColor,
    textColor,
    logoPosition = "left",
    hoverColor,
    activeColor,
    sticky = true,
    shadow = true,
  } = args

  const [expanded, setExpanded] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    Streamlit.setFrameHeight()
  }, [expanded])

  // Handle scroll effect for sticky navbar
  useEffect(() => {
    if (sticky) {
      const handleScroll = () => {
        const isScrolled = window.scrollY > 10
        setScrolled(isScrolled)
      }

      window.addEventListener("scroll", handleScroll)
      return () => window.removeEventListener("scroll", handleScroll)
    }
  }, [sticky])

  // Enhanced navbar classes with better styling
  const navbarClass = customClasses?.container || 
    `navbar navbar-expand-lg ${sticky ? "sticky-top" : ""} ${
      shadow ? "navbar-shadow" : ""
    } ${scrolled ? "navbar-scrolled" : ""}`

  // Enhanced link classes with hover effects
  const linkClass = customClasses?.link || 
    "nav-link fw-medium mx-2 position-relative nav-link-custom"

  const navbarStyle: React.CSSProperties = {
    backgroundColor: backgroundColor || "rgba(13, 110, 253, 0.95)",
    backdropFilter: "blur(10px)",
    transition: "all 0.3s ease",
    ...(scrolled && {
      backgroundColor: backgroundColor || "rgba(13, 110, 253, 0.98)",
      paddingTop: "0.5rem",
      paddingBottom: "0.5rem",
    }),
    ...(customStyles?.container || {}),
  }

  const textStyle: React.CSSProperties = {
    color: textColor || "white",
    transition: "color 0.3s ease",
  }

  const hoverStyle = {
    color: hoverColor || "rgba(255, 255, 255, 0.8)",
  }

  const activeStyle = {
    color: activeColor || "#ffffff",
  }

  return (
    <>
      <style>
        {`
          .navbar-shadow {
            box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1) !important;
          }
          
          .navbar-scrolled {
            box-shadow: 0 4px 30px rgba(0, 0, 0, 0.15) !important;
          }
          
          .nav-link-custom {
            position: relative;
            padding: 0.5rem 1rem !important;
            border-radius: 0.375rem;
            transition: all 0.3s ease;
          }
          
          .nav-link-custom::before {
            content: '';
            position: absolute;
            bottom: 0;
            left: 50%;
            width: 0;
            height: 2px;
            background: ${activeColor || "white"};
            transition: all 0.3s ease;
            transform: translateX(-50%);
          }
          
          .nav-link-custom:hover::before {
            width: 80%;
          }
          
          .nav-link-custom:hover {
            transform: translateY(-1px);
            background: rgba(255, 255, 255, 0.1);
          }
          
          .navbar-toggler {
            border: none;
            padding: 0.25rem 0.5rem;
          }
          
          .navbar-toggler:focus {
            box-shadow: none;
          }
          
          .navbar-toggler-icon {
            background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3e%3cpath stroke='${(textColor || "white").replace("#", "%23")}' stroke-linecap='round' stroke-miterlimit='10' stroke-width='2' d='M4 7h22M4 15h22M4 23h22'/%3e%3c/svg%3e");
          }
          
          .navbar-brand {
            transition: all 0.3s ease;
          }
          
          .navbar-brand:hover {
            transform: scale(1.05);
          }
          
          @media (max-width: 991.98px) {
            .navbar-collapse {
              background: ${backgroundColor || "rgba(13, 110, 253, 0.98)"};
              backdrop-filter: blur(10px);
              border-radius: 0.5rem;
              margin-top: 1rem;
              padding: 1rem;
              box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
            }
            
            .nav-link-custom {
              margin: 0.25rem 0;
              text-align: center;
            }
            
            .nav-link-custom::before {
              display: none;
            }
          }
          
          /* Smooth transitions for mobile menu */
          .navbar-collapse {
            transition: all 0.3s ease;
          }
        `}
      </style>

      <nav className={navbarClass} style={navbarStyle}>
        <div className="container-fluid">
          <div className="d-flex align-items-center w-100">
            {/* Logo on left */}
            {logoPosition === "left" && (
              <a 
                className="navbar-brand d-flex align-items-center me-4" 
                href="#"
                style={textStyle}
              >
                {logoUrl ? (
                  <img 
                    src={logoUrl} 
                    alt="logo" 
                    height="40" 
                    className="me-2 rounded"
                    style={{ transition: "all 0.3s ease" }}
                  />
                ) : (
                  <strong style={textStyle}>LOGO</strong>
                )}
              </a>
            )}

            {/* Mobile toggler */}
            <button
              className="navbar-toggler ms-auto"
              type="button"
              onClick={() => setExpanded(!expanded)}
              aria-controls="navbarNav"
              aria-expanded={expanded}
              aria-label="Toggle navigation"
              style={textStyle}
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            {/* Navigation menu */}
            <div
              className={`collapse navbar-collapse ${
                logoPosition === "left" ? "justify-content-end" : "justify-content-start"
              } ${expanded ? "show" : ""}`}
              id="navbarNav"
            >
              <ul className="navbar-nav align-items-center">
                {menuItems.map((item: MenuItem, i: number) => (
                  <li key={i} className="nav-item">
                    <a
                      className={linkClass}
                      style={textStyle}
                      href={item.link}
                      target={item.newTab ? "_blank" : "_self"}
                      rel="noreferrer"
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = hoverStyle.color
                        e.currentTarget.style.transform = "translateY(-1px)"
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = textStyle.color || "white"
                        e.currentTarget.style.transform = "translateY(0)"
                      }}
                    >
                      {item.icon && (
                        <i className={`${item.icon} me-2`}></i>
                      )}
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Logo on right */}
            {logoPosition === "right" && (
              <a
                className="navbar-brand d-flex align-items-center ms-auto"
                href="#"
                style={textStyle}
              >
                {logoUrl ? (
                  <img 
                    src={logoUrl} 
                    alt="logo" 
                    height="40" 
                    className="ms-3 rounded"
                    style={{ transition: "all 0.3s ease" }}
                  />
                ) : (
                  <strong style={textStyle}>LOGO</strong>
                )}
              </a>
            )}
          </div>
        </div>
      </nav>
    </>
  )
}

export default withStreamlitConnection(Navbar)