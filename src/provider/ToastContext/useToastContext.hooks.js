import React from "react"
import { ToasterContext } from "."

export function useToastContext() {
  return React.useContext(ToasterContext)
}
