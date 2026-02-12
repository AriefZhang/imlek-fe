import React from "react"
import { useNavigate } from "react-router"
import { useTxApi } from "../../hooks/useApi/collections"
import { HistoryRowSkeleton } from "../../component/Loading/Skeleton"
import IconOpenDetail from "../../component/Icons/IconOpenDetail"
import { formatRupiah } from "../../helper"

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
  const goToSummary = (id) => navigate(`/history/summary`)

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
          <div
            className='text-sm font-semibold px-2 py-1 bg-blue-700 text-white rounded-md'
            onClick={goToSummary}
          >
            Summary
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
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: 14,
            }}
          >
            <thead>
              <tr style={{ background: "#f9fafb" }}>
                <th style={thStyle}>ID</th>
                <th style={thStyle}>Payment</th>
                <th style={thStyle}>Items</th>
                <th style={{ ...thStyle, textAlign: "right" }}>Total</th>
              </tr>
            </thead>

            <tbody>
              {getTxListReq?.loading && (
                <tr>
                  <td
                    colSpan={4}
                    style={{
                      ...tdStyle,
                      textAlign: "center",
                    }}
                  >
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
                  </td>
                </tr>
              )}
              {allHistory?.data.length === 0 && (
                <tr>
                  <td colSpan={4} style={{ ...tdStyle, textAlign: "center" }}>
                    No history found
                  </td>
                </tr>
              )}
              {allHistory?.data.map((tx) => (
                <tr key={tx.id} style={trStyle}>
                  <td style={tdEllipsisStyle}>{tx.id}</td>
                  <td style={tdStyle}>{tx.paymentMethod}</td>
                  <td style={tdStyle}>{tx.itemTransactions.length} items</td>
                  <td
                    style={{
                      ...tdStyle,
                      textAlign: "right",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "flex-end",
                      gap: 6,
                      fontWeight: 600,
                    }}
                  >
                    {formatRupiah(tx.totalAmount)}{" "}
                    <span
                      onClick={() => goToTxDetail(tx.id)}
                      style={{ paddingInline: 2 }}
                    >
                      <IconOpenDetail size={16} />
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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
