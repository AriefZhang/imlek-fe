import React from "react"
import { useNavigate } from "react-router"
import { useTxApi } from "../../../hooks/useApi/collections"
import { STANDS_LIST } from "../../../constants"
import { Skeleton } from "../../../component/Loading/Skeleton"
import { formatRupiah } from "../../../helper"

function StandItemHistoryRowGrid({ standItem }) {
  return (
    <div className='pb-[2px] grid grid-cols-9 items-center border-b-1 border-gray-200'>
      {/* name */}
      <div className='col-span-9 text-sm font-semibold'>
        {standItem.code} - {standItem.name}
      </div>

      {/* transaction */}
      <div className='col-span-6 text-sm'>
        Quantity sold:{" "}
        <span className='font-semibold'>{standItem.totalqty} pcs</span>
      </div>

      {/* transaction */}
      <div className='col-span-3 text-sm'>
        Total Tx: <span className='font-semibold'>{standItem.totaltx} x</span>
      </div>

      {/* price */}
      <div className='col-span-9 text-sm'>
        Total amount:{" "}
        <span className='font-semibold'>
          {formatRupiah(standItem.totalamount)}
        </span>
      </div>
    </div>
  )
}

export default function ItemTransaction() {
  const navigate = useNavigate()

  const [currentStand, setCurrentStand] = React.useState(1)
  const [searchInput, setSearchInput] = React.useState("")
  const [standItemHistory, setStandItemHistory] = React.useState([])

  const { itemTransactionSummary, requests } = useTxApi()
  const reqGetItems = requests["itemTransactionSummary"]

  const handleChangeStand = (id) => {
    if (id === currentStand) return
    setStandItemHistory([])
    setCurrentStand(id)
    setSearchInput("")
  }

  const getItemHistory = async () => {
    const res = await itemTransactionSummary(currentStand, {})
    if (!res?.data) return
    setStandItemHistory(res.data)
  }

  React.useEffect(() => {
    getItemHistory()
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

        <div style={{ width: "100%", overflowX: "auto" }}>
          <div>
            <div style={{ overflowY: "auto", maxHeight: 400 }}>
              <div
                style={{
                  padding: 8,
                  display:
                    reqGetItems?.loading ||
                    reqGetItems?.error ||
                    (standItemHistory?.length === 0 && !reqGetItems?.loading)
                      ? "flex"
                      : "none",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                {reqGetItems?.loading && <Skeleton height={36} />}
                {standItemHistory?.length === 0 && !reqGetItems?.loading && (
                  <div>No data</div>
                )}
              </div>
              {standItemHistory?.map((standItem) => (
                <StandItemHistoryRowGrid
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
