import "bootstrap/dist/css/bootstrap.min.css"

import React, { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import MyComponent from "./MyComponent"
import TestNavbar from "./TestNavbar"

const rootElement = document.getElementById("root")

if (!rootElement) {
  throw new Error("Root element not found")
}

const root = createRoot(rootElement)

root.render(
  <StrictMode>
    <MyComponent />
  </StrictMode>
)

// import "./App"