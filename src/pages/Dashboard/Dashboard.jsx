import React from "react"

import { useItemApi } from "../../hooks/useApi/collections"
import { useComponentContext } from "../../provider/ComponentContext/useComponentContext.hooks"
import { useNavigate } from "react-router"
import { useUserContext } from "../../provider/UserContext/useUserContext.hooks"
import ProgressBar from "../../component/Loading/ProgressBar"
import { Skeleton } from "../../component/Loading/Skeleton"

function StandItemRowGrid({ standItem, onAddToCart }) {
  const [qty, setQty] = React.useState(1)

  const onSubmit = () => {
    const safeQty = Math.min(Math.max(qty, 1), standItem.quantity)

    onAddToCart({
      id: standItem.id,
      quantity: safeQty,
      name: standItem.name,
      price: standItem.price,
    })
  }

  return (
    <div style={rowGridStyle}>
      {/* name */}
      <div style={cellNameStyle}>{standItem.name}</div>

      {/* price */}
      <div style={cellStyle}>{standItem.price}</div>

      {/* stock */}
      <div style={cellStyle}>{standItem.quantity}</div>

      {/* qty */}
      <div style={cellStyle}>
        <div style={qtyWrapperStyle}>
          <button
            type='button'
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            style={qtyButtonStyle}
          >
            −
          </button>

          <input
            type='text'
            inputMode='numeric'
            pattern='[0-9]*'
            value={qty}
            onChange={(e) => {
              const val = e.target.value.replace(/\D/g, "")
              const num = Number(val || 1)

              setQty(Math.min(Math.max(num, 1), standItem.quantity))
            }}
            style={qtyInputStyle}
          />

          <button
            type='button'
            onClick={() => setQty((q) => Math.min(standItem.quantity, q + 1))}
            style={qtyButtonStyle}
            disabled={qty >= standItem.quantity}
          >
            +
          </button>
        </div>
      </div>

      {/* action */}
      <div style={cellActionStyle}>
        <button
          type='button'
          onClick={onSubmit}
          disabled={standItem.quantity === 0}
          style={addButtonStyle}
        >
          Add
        </button>
      </div>
    </div>
  )
}

function StandItemTitleGrid() {
  return (
    <div style={rowGridTytleStyle}>
      {/* name */}
      <div style={cellNameStyle}>Name</div>

      {/* price */}
      <div style={cellStyle}>Price</div>

      {/* stock */}
      <div style={cellStyle}>Stk</div>

      {/* qty */}
      <div style={{ ...cellStyle, width: 50 }}>Q'ty</div>

      {/* action */}
      <div style={{ ...cellActionStyle, width: 50 }}>Act</div>
    </div>
  )
}

export default function Dashboard() {
  const navigate = useNavigate()
  const { state, actions } = useComponentContext()
  const { state: userState, actions: userActions } = useUserContext()
  const { getStandItems, requests } = useItemApi()

  const reqGetItems = requests["getStandItems"]

  const [currentStand, setCurrentStand] = React.useState(1)
  const [standItems, setStandItems] = React.useState([])

  const stands = [
    {
      name: "Stand 1",
      id: 1,
    },
    {
      name: "Stand 2",
      id: 2,
    },
    {
      name: "Stand 3",
      id: 3,
    },
    {
      name: "Stand 4",
      id: 4,
    },
    {
      name: "Stand 5",
      id: 5,
    },
  ]

  const handleGetStandItems = async () => {
    try {
      const standItems = await getStandItems(currentStand)
      if (!standItems?.data) return
      setStandItems(standItems.data)
    } catch (error) {
      alert(error.message)
    }
  }

  const handleChangeStand = (id) => {
    setStandItems([])
    setCurrentStand(id)
  }

  const goToCart = () => navigate("/cart")
  const gotoHistory = () => navigate("/history")
  const goToAddItem = () => navigate("/add-item")

  const isSuperAdmin = userState.userLoginData?.role === "SUPER_ADMIN"

  React.useEffect(() => {
    handleGetStandItems()
  }, [currentStand])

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
        <div
          style={{
            display: "flex",
            alignItems: "center",
            alignSelf: "flex-end",
            gap: 8,
          }}
        >
          <div
            style={{
              marginBottom: 16,
              padding: "6px 12px",
              fontSize: 14,
              fontWeight: "bold",
              borderRadius: 8,
              background: "#0f7280",
              color: "white",
              width: "fit-content",
              whiteSpace: "pre-wrap",
              cursor: "pointer",
            }}
            onClick={userActions.handleLogout}
          >
            Log out
          </div>

          {isSuperAdmin && (
            <div
              style={{
                marginBottom: 16,
                padding: "6px 12px",
                fontSize: 14,
                fontWeight: "bold",
                borderRadius: 8,
                background: "#0f7280",
                color: "white",
                width: "fit-content",
                cursor: "pointer",
              }}
              onClick={goToAddItem}
            >
              Add Item
            </div>
          )}

          <div
            style={{
              marginBottom: 16,
              padding: "6px 12px",
              fontSize: 14,
              fontWeight: "bold",
              borderRadius: 8,
              background: "#3b1414",
              color: "white",
              width: "fit-content",
              cursor: "pointer",
            }}
            onClick={gotoHistory}
          >
            Tx History
          </div>

          <div
            style={{
              marginBottom: 16,
              padding: "6px 12px",
              fontSize: 14,
              fontWeight: "bold",
              borderRadius: 8,
              background: "#bf3676",
              color: "white",
              width: "fit-content",
              cursor: "pointer",
            }}
            onClick={goToCart}
          >
            Cart {state.cart.length ? `(${state.cart.length})` : ""}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "row",
            gap: 4,
            marginBottom: 16,
          }}
        >
          {stands.map((stand) => {
            const active = stand.id === currentStand

            return (
              <div
                key={stand.id}
                style={{
                  padding: `4px 8px`,
                  borderRadius: 8,
                  background: active
                    ? "rgba(37, 99, 235, 1)"
                    : "rgba(37, 99, 235, 0.8)",
                  color: "white",
                  cursor: "pointer",
                  fontSize: 14,
                  width: "100%",
                  textAlign: "center",
                }}
                onClick={() => handleChangeStand(stand.id)}
              >
                {stand.name}
              </div>
            )
          })}
        </div>

        <div style={{ width: "100%", overflowX: "auto" }}>
          <div>
            <StandItemTitleGrid />
            <div style={{ overflowY: "auto", maxHeight: 400 }}>
              <div
                style={{
                  padding: 8,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                {reqGetItems?.loading && <Skeleton height={36} />}
                {reqGetItems?.error && <div>Error: {reqGetItems?.error}</div>}
                {standItems?.length === 0 && !reqGetItems?.loading && (
                  <div>No data</div>
                )}
              </div>
              {standItems?.map((standItem) => (
                <StandItemRowGrid
                  key={standItem.id}
                  standItem={standItem}
                  onAddToCart={(payload) => {
                    actions.addToCart(payload)
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const rowGridTytleStyle = {
  display: "grid",
  gridTemplateColumns: "1fr 40px 58px auto auto",
  gap: 8,
  alignItems: "center",
  padding: "8px 0",
  borderBottom: "1px solid #eee",
}

const rowGridStyle = {
  display: "grid",
  gridTemplateColumns: "1fr 40px 30px auto auto",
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

const addButtonStyle = {
  padding: "6px 10px",
  borderRadius: 6,
  border: "1px solid #2563eb",
  background: "#2563eb",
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
