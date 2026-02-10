import React from "react"
import { useNavigate } from "react-router"

import { useToastContext } from "../ToastContext/useToastContext.hooks"
import {
  IS_LOGIN,
  USER_ACCOUNT_DATA,
  USER_LOGIN_DATA,
} from "../../constants/userConstants"
import useLocalStorage from "../../hooks/useLocalStorage"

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
  actions: {},
})

export default function UserProvider({ children }) {
  const { action: toastAction } = useToastContext()

  const [isLogin, setIsLogin] = React.useState(() => {
    if (typeof window !== "undefined") {
      const isLogin = localStorage.getItem(IS_LOGIN)
      if (isLogin) return true
    }
    return false
  })

  const [userLoginData, setUserLoginData] = useLocalStorage(
    USER_LOGIN_DATA,
    null
  )

  const [userAccount, setUserAccount] = useLocalStorage(USER_ACCOUNT_DATA, null)

  return (
    <UserContext.Provider
      value={{
        state: {
          isLogin,
          userLoginData,
          userAccount,
        },
        setState: { setIsLogin, setUserLoginData, setUserAccount },
        actions: {},
      }}
    >
      {children}
    </UserContext.Provider>
  )
}
