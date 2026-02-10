import { Navigate, Outlet } from "react-router-dom"
import { useUserContext } from "../../provider/UserContext/useUserContext.hooks"

export default function AuthGuard() {
  const { state } = useUserContext()
  const { isLogin } = state

  // belum login → hanya boleh di /login
  if (!isLogin) {
    return <Navigate to='/login' replace />
  }

  // sudah login → boleh akses protected routes
  return <Outlet />
}
