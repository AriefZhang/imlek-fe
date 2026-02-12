import React from "react"
import { useNavigate } from "react-router"

import { useToastContext } from "../ToastContext/useToastContext.hooks"
import {
  IS_LOGIN,
  USER_ACCOUNT_DATA,
  USER_LOGIN_DATA,
} from "../../constants/userConstants"
import useLocalStorage from "../../hooks/useLocalStorage"
import { useAuthApi } from "../../hooks/useApi/collections"

export const UserContext = React.createContext({
  state: {
    isLogin: false,
    userLoginData: null,
    userAccount: null,
  },
  setState: {
    setIsLogin: () => false,
    setUserLoginData: () => null,
    setUserAccount: () => null,
  },
  actions: {
    handleLogin: () => new Promise(() => {}),
    handleLogout: () => {},
  },
})

export default function UserProvider({ children }) {
  const { actions: toastAction } = useToastContext()

  const [isLogin, setIsLogin] = React.useState(() => {
    if (typeof window !== "undefined") {
      const isLogin = localStorage.getItem(IS_LOGIN)
      if (isLogin === "true") return true
    }
    return false
  })

  const [userLoginData, setUserLoginData] = useLocalStorage(
    USER_LOGIN_DATA,
    null
  )

  const [userAccount, setUserAccount] = useLocalStorage(USER_ACCOUNT_DATA, null)

  const { login, addAdmin, getMyData } = useAuthApi()

  const handleLogin = async ({ email, password }) => {
    try {
      const options = {
        body: {
          email,
          password,
        },
      }

      const res = await login(options)
      if (!res.data) return
      setIsLogin(true)
      localStorage.setItem(IS_LOGIN, true)
      setUserLoginData(res.data)
    } catch (err) {
      toastAction.showToast({ message: err.message, type: "error" })
      alert(err.message)
    }
  }

  const handleLogout = () => {
    setIsLogin(false)
    localStorage.removeItem(IS_LOGIN)
    localStorage.removeItem(USER_LOGIN_DATA)
    localStorage.removeItem(USER_ACCOUNT_DATA)
  }

  return (
    <UserContext.Provider
      value={{
        state: {
          isLogin,
          userLoginData,
          userAccount,
        },
        setState: { setIsLogin, setUserLoginData, setUserAccount },
        actions: {
          handleLogin,
          handleLogout,
        },
      }}
    >
      {children}
    </UserContext.Provider>
  )
}
