import React from "react"
import { UserContext } from "."

export function useUserContext() {
  return React.useContext(UserContext)
}
