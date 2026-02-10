import "./App.css"
import { createBrowserRouter, RouterProvider } from "react-router-dom"

import { useToastContext } from "./provider/ToastContext/useToastContext.hooks"

const router = createBrowserRouter([
  {
    path: "/",
    element: <div>Hello World</div>,
  },
])

function App() {
  const state = useToastContext()

  console.log({ state })
  return <RouterProvider router={router} />
}

export default App
