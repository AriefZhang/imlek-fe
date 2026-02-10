import React from "react"
import { useNavigate } from "react-router"

import { useToastContext } from "../ToastContext/useToastContext.hooks"
import { IS_LOGIN, USER_ACCOUNT_DATA, USER_LOGIN_DATA } from "../../constants"
import useLocalStorage from "../../hooks/useLocalStorage"

export const ComponentContext = React.createContext({
  state: {},
  setState: {},
  actions: {},
})

export default function ComponentProvider({ children }) {
  const { action: toastAction } = useToastContext()

  return (
    <ComponentContext.Provider
      value={{
        state: {},
        setState: {},
        actions: {},
      }}
    >
      {children}
    </ComponentContext.Provider>
  )
}
