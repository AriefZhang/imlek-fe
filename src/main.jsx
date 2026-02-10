import React, { Component } from "react"
import ReactDOM from "react-dom/client"
import "./index.css"

import App from "./App"
import ToasterProvider from "./provider/ToastContext"
import UserProvider from "./provider/UserContext"
import ComponentProvider from "./provider/ComponentContext"

const root = ReactDOM.createRoot(document.getElementById("root"))
root.render(
  <React.StrictMode>
    <ToasterProvider>
      <UserProvider>
        <ComponentProvider>
          <App />
        </ComponentProvider>
      </UserProvider>
    </ToasterProvider>
  </React.StrictMode>
)
