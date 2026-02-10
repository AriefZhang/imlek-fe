import "./App.css"
import { createBrowserRouter, RouterProvider } from "react-router-dom"

import AuthGuard from "./routes/AuthGuard"
import LoginGuard from "./routes/LoginGuard"

import LoginLayout from "./pages/Login/LoginLayout"
import Dashboard from "./pages/Dashboard/Dashboard"
import Cart from "./pages/Cart/Cart"
import History from "./pages/History/History"
import HistoryDetail from "./pages/History/Detail/HistoryDetail"
import AddItem from "./pages/AddItem/AddItem"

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
  {
    element: <AuthGuard />,
    children: [
      {
        path: "/history",
        element: <History />,
      },
    ],
  },
  {
    element: <AuthGuard />,
    children: [
      {
        path: "/history/:id",
        element: <HistoryDetail />,
      },
    ],
  },
  {
    element: <AuthGuard />,
    children: [
      {
        path: "/add-item",
        element: <AddItem />,
      },
    ],
  },
])

function App() {
  return <RouterProvider router={router} />
}

export default App
