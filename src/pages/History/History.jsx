import React from "react"
import { useNavigate } from "react-router"
import { useTxApi } from "../../hooks/useApi/collections"
import { HistoryRowSkeleton } from "../../component/Loading/Skeleton"
import IconOpenDetail from "../../component/Icons/IconOpenDetail"
import { formatRupiah } from "../../helper"
import { VoucherIcon } from "../../component/Icons/VoucherIcon"

export default function History() {
  const navigate = useNavigate()

  const { getTxList, requests } = useTxApi()
  const getTxListReq = requests["getTxList"]

  const [allHistory, setAllHistory] = React.useState(null)

  const getAllTx = async () => {
    const res = await getTxList({ params: { page: 1, limit: 50 } })
    setAllHistory(res.data)
  }

  const goToTxDetail = (id) => navigate(`/history/${id}`)
  const goToSummary = () => navigate(`/history/summary`)
  const goToItemTransaction = () => navigate(`/history/item`)

  React.useEffect(() => {
    if (!allHistory) getAllTx()
  }, [allHistory])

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
        <div className='flex justify-between items-baseline'>
          <div
            onClick={() => navigate(-1)}
            style={{ cursor: "pointer", marginBottom: 16, fontWeight: "bold" }}
          >
            {"< Back"}
          </div>
          <div className='flex items-center gap-2'>
            <div
              className='text-sm font-semibold px-2 py-1 bg-blue-700 text-white rounded-md'
              onClick={goToItemTransaction}
            >
              Per Items
            </div>

            <div
              className='text-sm font-semibold px-2 py-1 bg-blue-700 text-white rounded-md'
              onClick={goToSummary}
            >
              Summary
            </div>
          </div>
        </div>

        <div
          style={{
            border: "1px solid #ddd",
            borderRadius: 6,
            overflowY: "auto",
            maxHeight: 400,
          }}
        >
          <div
            style={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: 14,
            }}
          >
            <div className='w-full grid grid-cols-8 items-center gap-1 p-1 bg-gray-100 border-b border-gray-200 text-xm font-bold'>
              <div className='col-span-1'>ID</div>
              <div className='col-span-2'>Payment</div>
              <div className='col-span-2 flex items-center gap-1'>Items</div>
              <div className='col-span-3 flex items-center justify-center'>
                Total
              </div>
            </div>

            <div>
              {getTxListReq?.loading && (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                  }}
                >
                  {Array.from({ length: 3 }).map((_, i) => (
                    <HistoryRowSkeleton key={i} />
                  ))}
                </div>
              )}
              {allHistory?.data.length === 0 && (
                <div>
                  <div colSpan={4} style={{ textAlign: "center" }}>
                    No history found
                  </div>
                </div>
              )}
              {allHistory?.data.map((tx) => (
                <div
                  key={tx.id}
                  className='w-full grid grid-cols-8 items-center gap-1 p-1'
                >
                  <div className='col-span-1'>{tx.id}</div>
                  <div className='col-span-2'>{tx.paymentMethod}</div>
                  <div className='col-span-2 flex items-center gap-1'>
                    {tx.itemTransactions.length} items{" "}
                    {!!tx.totalVoucherValue && (
                      <span>
                        <VoucherIcon size={14} color='#542c02' />
                      </span>
                    )}
                  </div>
                  <div className='col-span-3 font-bold flex items-center justify-end gap-1'>
                    {formatRupiah(tx.totalAmount)}{" "}
                    <span
                      onClick={() => goToTxDetail(tx.id)}
                      style={{ paddingInline: 2 }}
                    >
                      <IconOpenDetail size={16} color='#212121' />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const thStyle = {
  textAlign: "left",
  padding: "10px 8px",
  borderBottom: "1px solid #e5e7eb",
  fontWeight: 600,
  position: "sticky",
  top: 0,
  background: "#f9fafb",
  zIndex: 1,
}

const tdStyle = {
  padding: "8px",
  borderBottom: "1px solid #eee",
  verticalAlign: "middle",
}

const tdEllipsisStyle = {
  ...tdStyle,
  maxWidth: 120,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
}

const trStyle = {
  cursor: "pointer",
}
