import React from "react"

import { useToastContext } from "../ToastContext/useToastContext.hooks"
import useSessionStorage from "../../hooks/useSessionStorage"

export const ComponentContext = React.createContext({
  state: {},
  setState: {},
  actions: {},
})

export default function ComponentProvider({ children }) {
  const [cart, setCart] = useSessionStorage("cart", [])

  const addToCart = (item) => {
    const safeQty = Math.max(1, Number(item.quantity) || 1)

    setCart((prev) => {
      const idx = prev.findIndex((i) => i.id === item.id)

      if (idx !== -1) {
        const next = [...prev]

        next[idx] = {
          ...next[idx],
          quantity: next[idx].quantity + safeQty,
        }

        return next
      }

      return [
        ...prev,
        {
          ...item,
          quantity: safeQty,
        },
      ]
    })
  }

  const updateCartItemQty = (id, quantity) => {
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    )
  }

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id))
  }

  const clearCart = () => {
    setCart([])
  }

  return (
    <ComponentContext.Provider
      value={{
        state: { cart },
        setState: { setCart },
        actions: {
          addToCart,
          updateCartItemQty,
          removeFromCart,
          clearCart,
        },
      }}
    >
      {children}
    </ComponentContext.Provider>
  )
}
