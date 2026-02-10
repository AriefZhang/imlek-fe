import React from "react"

export const ToasterContext = React.createContext({
  state: {
    toasts: [],
  },
  setState: { setToasts: () => [] },
  actions: {
    showToast: (toast) => null,
    removeToast: (id) => null,
  },
})

export default function ToasterProvider({ children }) {
  // List of Toaster
  const [toasts, setToasts] = React.useState([])

  const showToast = (toast) => {
    const id = crypto.randomUUID()
    setToasts((prev) => {
      if (prev[0]?.message === toast.message) return prev

      return [{ ...toast, id }]
    })
  }

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }
  return (
    <ToasterContext.Provider
      value={{
        state: {
          toasts,
        },
        setState: { setToasts },
        actions: {
          showToast,
          removeToast,
        },
      }}
    >
      {children}
    </ToasterContext.Provider>
  )
}
