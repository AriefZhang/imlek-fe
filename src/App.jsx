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
import AddMember from "./pages/AddMember/AddMember"
import EditItem from "./pages/EditItem"
import Summary from "./pages/History/Income"
import ItemTransaction from "./pages/History/ItemTransaction"

const router = createBrowserRouter([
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
        path: "/",
        element: <Dashboard />,
      },
      {
        path: "/cart",
        element: <Cart />,
      },
      {
        path: "/history",
        element: <History />,
      },
      {
        path: "history/summary",
        element: <Summary />,
      },
      {
        path: "history/item",
        element: <ItemTransaction />,
      },
      {
        path: "/history/:id",
        element: <HistoryDetail />,
      },
      {
        path: "/add-item",
        element: <AddItem />,
      },
      {
        path: "/add-member",
        element: <AddMember />,
      },
      {
        path: "/edit-item",
        element: <EditItem />,
      },
    ],
  },
])

function App() {
  return <RouterProvider router={router} />
}

export default App
