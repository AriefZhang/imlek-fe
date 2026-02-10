import "./App.css"
import { createBrowserRouter, RouterProvider } from "react-router-dom"

import AuthGuard from "./routes/AuthGuard"
import LoginGuard from "./routes/LoginGuard"

import LoginLayout from "./pages/Login/LoginLayout"
import Dashboard from "./pages/Dashboard/Dashboard"
import Cart from "./pages/Cart/Cart"

const router = createBrowserRouter([
  {
    element: <AuthGuard />,
    children: [
      {
        path: "/",
        element: <Dashboard />,
      },
    ],
  },
  {
    element: <LoginGuard />,
    children: [
      {
        path: "/login",
        element: <LoginLayout />,
      },
    ],
  },
  {
    element: <AuthGuard />,
    children: [
      {
        path: "/cart",
        element: <Cart />,
      },
    ],
  },
])

function App() {
  return <RouterProvider router={router} />
}

export default App
