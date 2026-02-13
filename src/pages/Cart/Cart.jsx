import React from "react"

import { useComponentContext } from "../../provider/ComponentContext/useComponentContext.hooks"
import { useTxApi } from "../../hooks/useApi/collections"
import Dropdown from "../../component/Dropdown"
import { useNavigate } from "react-router"
import Spinner from "../../component/Loading/Spinner"
import { formatRupiah } from "../../helper"

function CartItemRowGrid({ item, onUpdateItem, onRemoveFromCart }) {
  const [qty, setQty] = React.useState(item.quantity)

  const onRemove = () => onRemoveFromCart(item.id)

  const clampQty = (value) => {
    onUpdateItem(item.id, value)
    setQty(value)
    return value
  }

  React.useEffect(() => {
    setQty(item.quantity)
  }, [item.quantity])

  return (
    <div className='pb-[2px] grid grid-cols-9 items-center border-b-1 border-gray-200'>
      {/* name */}
      <div className='col-span-9 text-sm font-semibold'>{item.name}</div>

      {/* price */}
      <div className='col-span-4 text-sm'>
        IDR <span className='font-semibold'>{item.price}</span>
      </div>

      {/* qty */}
      <div className='col-span-3 text-sm'>
        <div style={qtyWrapperStyle}>
          <button
            type='button'
            onClick={() => setQty((q) => clampQty(q - 1))}
            style={qtyButtonStyle}
            disabled={qty <= 1}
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
      <div className='col-span-2 place-self-end'>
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

  const { addTx, requests } = useTxApi()
  const reqAddTx = requests["addTx"]

  const [paymentMethod, setPaymentMethod] = React.useState("Cash")

  const onUpdateItem = (item, qty) => actions.updateCartItemQty(item, qty)
  const onRemoveFromCart = (id) => actions.removeFromCart(id)

  const handleClear = () => actions.clearCart()

  const handleTx = async () => {
    if (!state.cart.length) return
    await addTx({ body: { items: state.cart, paymentMethod, note: " " } })
    handleClear()
    navigate("/")
  }

  const total = React.useMemo(() => {
    return state.cart.reduce((a, b) => a + b.price * b.quantity, 0)
  }, [state.cart])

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
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <div
              onClick={() => navigate(-1)}
              style={{
                cursor: "pointer",
                marginRight: 16,
                fontWeight: "bold",
              }}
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
              {reqAddTx?.loading ? <Spinner size={12} label=' ' /> : "Puchase"}
            </div>

            {!!state.cart?.length && (
              <div
                style={{
                  marginLeft: 8,
                  padding: "6px 12px",
                  fontSize: 14,
                  fontWeight: "bold",
                  borderRadius: 8,
                  background: "#bf3676",
                  color: "white",
                  width: "fit-content",
                }}
                onClick={handleClear}
              >
                Clear
              </div>
            )}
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
            ]}
          />
        </div>

        <div className='pr-1 overflow-y-auto max-h-[320px]'>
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

        <div className='flex justify-between mt-2 pt-2 border-t-2 border-gray-600 text-sm font-bold'>
          <div>Grand Total:</div>

          <div>{formatRupiah(total)}</div>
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
  width: 20,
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
