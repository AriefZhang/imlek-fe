import React from "react"
import { ComponentContext } from "."

export function useComponentContext() {
  return React.useContext(ComponentContext)
}
