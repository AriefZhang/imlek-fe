import React from "react"

import { useComponentContext } from "../../provider/ComponentContext/useComponentContext.hooks"
import { useTxApi } from "../../hooks/useApi/collections"
import Dropdown from "../../component/Dropdown"
import { useNavigate } from "react-router"

function CartItemRowGrid({ item, onUpdateItem, onRemoveFromCart }) {
  const [qty, setQty] = React.useState(item.quantity)

  const onRemove = () => onRemoveFromCart(item.id)

  const clampQty = (value) => {
    const max = item.stock ?? item.quantity
    const qty = Math.min(Math.max(value, 1), max)
    onUpdateItem(item.id, qty)
    return qty
  }

  return (
    <div style={rowGridStyle}>
      {/* name */}
      <div style={cellNameStyle}>{item.name}</div>

      {/* price */}
      <div style={cellStyle}>IDR {item.price}</div>

      {/* stock */}
      <div style={cellStyle}></div>

      {/* qty */}
      <div style={cellStyle}>
        <div style={qtyWrapperStyle}>
          <button
            type='button'
            onClick={() => setQty((q) => clampQty(q - 1))}
            style={qtyButtonStyle}
            disabled={qty <= 0}
          >
            −
          </button>

          <input
            type='text'
            inputMode='numeric'
            pattern='[0-9]*'
            value={qty}
            onChange={(e) => {
              const raw = e.target.value.replace(/\D/g, "")
              const num = raw === "" ? "" : Number(raw)

              if (num === "") {
                setQty("")
                return
              }

              setQty(clampQty(num))
            }}
            style={qtyInputStyle}
          />

          <button
            type='button'
            onClick={() => setQty((q) => clampQty(q + 1))}
            style={qtyButtonStyle}
          >
            +
          </button>
        </div>
      </div>

      {/* action */}
      <div style={cellActionStyle}>
        <button
          type='button'
          onClick={onRemove}
          disabled={item.quantity === 0}
          style={delButtonStyle}
        >
          Del
        </button>
      </div>
    </div>
  )
}

export default function Cart() {
  const navigate = useNavigate()
  const { state, actions } = useComponentContext()

  const { addTx } = useTxApi()

  const [paymentMethod, setPaymentMethod] = React.useState("Cash")

  const onUpdateItem = (item, qty) => actions.updateCartItemQty(item, qty)
  const onRemoveFromCart = (id) => actions.removeFromCart(id)

  const handleTx = async () => {
    await addTx({ body: { items: state.cart, paymentMethod, note: " " } })
    actions.clearCart()
    navigate("/")
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f5f6fa",
        padding: 16,
      }}
    >
      <div
        style={{
          width: 380,
          padding: 12,
          borderRadius: 8,
          background: "#fff",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div
            style={{ display: "flex", alignItems: "center", marginBottom: 16 }}
          >
            <div
              onClick={() => navigate(-1)}
              style={{ cursor: "pointer", marginRight: 16, fontWeight: "bold" }}
            >
              {"< Back"}
            </div>

            <div
              style={{
                padding: "6px 12px",
                fontSize: 14,
                fontWeight: "bold",
                borderRadius: 8,
                background: "#bf3676",
                color: "white",
                width: "fit-content",
              }}
              onClick={handleTx}
            >
              Puchase
            </div>
          </div>
          <Dropdown
            placeholder='Select'
            value={paymentMethod}
            onChange={setPaymentMethod}
            options={[
              {
                label: "Cash",
                value: "Cash",
              },
              {
                label: "QRIS",
                value: "QRIS",
              },
              {
                label: "Transfer",
                value: "Transfer",
              },
            ]}
          />
        </div>

        <div style={{ width: "100%", overflowX: "auto" }}>
          <div>
            {!state.cart?.length && (
              <div style={{ padding: 12, textAlign: "center" }}>
                Cart is empty
              </div>
            )}
            {state.cart?.map((item) => (
              <CartItemRowGrid
                key={item.id}
                item={item}
                onUpdateItem={onUpdateItem}
                onRemoveFromCart={onRemoveFromCart}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

const rowGridStyle = {
  display: "grid",
  gridTemplateColumns: "1fr 64px 48px auto auto",
  gap: 8,
  alignItems: "center",
  padding: "8px 0",
  borderBottom: "1px solid #eee",
}

const qtyWrapperStyle = {
  display: "inline-flex",
  alignItems: "center",
  border: "1px solid #ddd",
  borderRadius: 6,
  overflow: "hidden",
}

const qtyButtonStyle = {
  width: 24,
  height: 24,
  border: "none",
  background: "#f3f4f6",
  cursor: "pointer",
  fontSize: 18,
  lineHeight: "24px",
}

const qtyInputStyle = {
  width: 32,
  minWidth: 32,
  height: 28,
  textAlign: "center",
  border: "none",
  outline: "none",
  fontSize: 14,
  padding: 0,
}

const delButtonStyle = {
  padding: "6px 10px",
  borderRadius: 6,
  border: "1px solid #780606",
  background: "#780606",
  color: "#fff",
  cursor: "pointer",
  fontSize: 13,
}

const cellStyle = {
  fontSize: 14,
  whiteSpace: "nowrap",
}

const cellNameStyle = {
  fontSize: 14,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
}

const cellActionStyle = {
  textAlign: "right",
}
