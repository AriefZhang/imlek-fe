import React from "react"
import { useNavigate } from "react-router"
import { useUserContext } from "../../provider/UserContext/useUserContext.hooks"
import { STANDS_LIST } from "../../constants"
import { useItemApi } from "../../hooks/useApi/collections"
import { Skeleton } from "../../component/Loading/Skeleton"
import Spinner from "../../component/Loading/Spinner"
import { useDebounceWithSearchInput } from "../../hooks/useDebounce"

function EditItemRow({ standItem, updateStandItem }) {
  const [qty, setQty] = React.useState(standItem.quantity)
  const [price, setPrice] = React.useState(standItem.price)
  const [name, setName] = React.useState(standItem.name)
  const [code, setCode] = React.useState(standItem.code)
  const [loading, setLoading] = React.useState(false)

  const onSave = async () => {
    setLoading(() => true)
    try {
      await updateStandItem(standItem.id, {
        body: { price, quantity: qty, name },
      })
    } catch (error) {
      alert(error.message)
    } finally {
      setLoading(() => false)
    }
  }

  return (
    <div className='py-1 grid grid-cols-9 items-center border-b-2 border-gray-500 gap-y-1'>
      {/* code */}
      <div className='pr-3 col-span-4 text-sm font-semibold flex items-center gap-1'>
        Code:
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className='py-1 px-2 w-full border-1 border-gray-200 rounded-2'
        />
      </div>

      {/* name */}
      <div className='col-span-5 text-sm font-semibold flex items-center gap-1'>
        Name:
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className='py-1 px-2 w-full border-1 border-gray-200 rounded-2'
        />
      </div>

      {/* price */}
      <div className='col-span-3 text-sm font-semibold flex items-center gap-2'>
        Rp.{" "}
        <input
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className='py-1 px-2 w-full border-1 border-gray-200 rounded-2'
        />
      </div>

      {/* qty */}
      <div className='ml-2 col-span-5 flex items-center gap-1 text-sm font-semibold '>
        Q'ty:
        <div style={qtyWrapperStyle} className=''>
          <button
            type='button'
            onClick={() => setQty((q) => q - 1)}
            style={qtyButtonStyle}
            disabled={qty === 0}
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

              setQty(num)
            }}
            style={qtyInputStyle}
          />

          <button
            type='button'
            onClick={() => setQty((q) => q + 1)}
            style={qtyButtonStyle}
          >
            +
          </button>
        </div>
      </div>

      {/* action */}
      <div className='col-span-1 place-self-end'>
        <button
          type='button'
          onClick={onSave}
          disabled={loading}
          style={saveButtonStyle}
        >
          {loading ? <Spinner size={12} label='  ' /> : "Save"}
        </button>
      </div>
    </div>
  )
}

export default function EditItem() {
  const navigate = useNavigate()
  const { state: userState, actions: userActions } = useUserContext()
  const { getStandItems, updateStandItem, requests } = useItemApi()
  const reqGetItems = requests["getStandItems"]

  const [currentStand, setCurrentStand] = React.useState(1)
  const [standItems, setStandItems] = React.useState([])

  const standRef = React.useRef(currentStand)

  const handleGetStandItems = React.useCallback(
    async (value) => {
      try {
        const standItems = await getStandItems(standRef.current, {
          params: { name: value },
        })
        if (!standItems?.data) return
        setStandItems(standItems.data)
      } catch (error) {
        if (error?.message === "jwt expired") {
          userActions.handleLogout()
          return
        }
        alert(error.message)
      }
    },
    [getStandItems]
  )

  const handleChangeStand = (id) => {
    if (id === currentStand) return
    setStandItems([])
    setCurrentStand(() => id)
    handleSearchChange({ target: { value: "" } })
  }

  const isSuperAdmin = userState.userLoginData?.role === "SUPER_ADMIN"

  // SEARCH FUNCTION
  const { value: searchInput, onChange: handleSearchChange } =
    useDebounceWithSearchInput(handleGetStandItems)

  React.useEffect(() => {
    if (!isSuperAdmin) navigate("/")
  }, [isSuperAdmin])

  React.useEffect(() => {
    handleGetStandItems()
  }, [])

  React.useEffect(() => {
    standRef.current = currentStand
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
          onClick={() => navigate(-1)}
          style={{ cursor: "pointer", marginBottom: 16, fontWeight: "bold" }}
        >
          {"< Back"}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "row",
            gap: 4,
            marginBottom: 16,
          }}
        >
          {STANDS_LIST.map((stand) => {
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

        <input
          placeholder='Search by name or code ...'
          value={searchInput}
          onChange={handleSearchChange}
          className='mb-2 py-1 px-2 w-full max-w-70 self-end border-2 border-gray-200 rounded-md text-sm'
        />

        <div style={{ width: "100%", overflowX: "auto" }}>
          <div>
            <div style={{ overflowY: "auto", maxHeight: 400 }}>
              <div
                style={{
                  padding: 8,
                  display:
                    reqGetItems?.loading ||
                    (standItems?.length === 0 && !reqGetItems?.loading)
                      ? "flex"
                      : "none",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                {reqGetItems?.loading && <Skeleton height={36} />}
                {standItems?.length === 0 && !reqGetItems?.loading && (
                  <div>No data</div>
                )}
              </div>
              {standItems?.map((standItem) => (
                <EditItemRow
                  key={standItem.id}
                  standItem={standItem}
                  updateStandItem={updateStandItem}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const qtyWrapperStyle = {
  display: "inline-flex",
  alignItems: "center",
  border: "1px solid #ddd",
  borderRadius: 6,
  overflow: "hidden",
}

const qtyButtonStyle = {
  width: 18,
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

const saveButtonStyle = {
  padding: "4px 10px",
  borderRadius: 6,
  border: "1px solid #24784a",
  background: "#24784a",
  color: "#fff",
  cursor: "pointer",
  fontSize: 13,
}
