import { Navigate, Outlet } from "react-router-dom"
import { useUserContext } from "../../provider/UserContext/useUserContext.hooks"

export default function GuestOnly() {
  const { state } = useUserContext()
  const { isLogin } = state

  // sudah login → tidak boleh ke /login
  if (isLogin) {
    return <Navigate to='/' replace />
  }

  return <Outlet />
}
