import React from "react"
import { useNavigate, useParams } from "react-router-dom"
import { useTxApi } from "../../../hooks/useApi/collections"

function Info({ label, value }) {
  return (
    <div>
      <div style={labelStyle}>{label}</div>
      <div style={valueStyle}>{value}</div>
    </div>
  )
}

export default function HistoryDetail() {
  const navigate = useNavigate()
  const { id } = useParams()

  const { getTxById } = useTxApi()

  const [tx, setTx] = React.useState(null)

  const getTx = async () => {
    const res = await getTxById(Number(id))
    setTx(res.data)
  }

  React.useEffect(() => {
    if (!tx) getTx()
  }, [tx])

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

        {/* Header */}
        <div style={cardStyle}>
          <div style={headerGridStyle}>
            <Info label='Transaction ID' value={tx?.id} />
            <Info label='Payment Method' value={tx?.paymentMethod} />
            <Info label='Total' value={`IDR ${tx?.totalAmount}`} />
            <Info
              label='Date'
              value={new Date(tx?.createdAt).toLocaleString()}
            />
            <Info label='Cashier' value={tx?.metadata?.cashier?.email || "-"} />
          </div>
        </div>

        {/* Items */}
        <div style={cardStyle}>
          <div style={sectionTitleStyle}>Items</div>

          <div style={tableWrapperStyle}>
            <table style={tableStyle}>
              <thead>
                <tr>
                  <th style={thStyle}>Code</th>
                  <th style={thStyle}>Name</th>
                  <th style={thStyle}>Price</th>
                  <th style={thStyle}>Qty</th>
                  <th style={{ ...thStyle, textAlign: "right" }}>Total</th>
                </tr>
              </thead>
              <tbody>
                {tx?.itemTransactions?.map((row) => (
                  <tr key={row.id}>
                    <td style={tdStyle}>{row.item.code}</td>
                    <td style={tdStyle}>{row.item.name}</td>
                    <td style={tdStyle}>IDR {row.item.price}</td>
                    <td style={tdStyle}>{row.quantity}</td>
                    <td style={{ ...tdStyle, textAlign: "right" }}>
                      IDR {row.totalAmountPerItem}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

const cardStyle = {
  border: "1px solid #e5e7eb",
  borderRadius: 8,
  padding: 12,
  background: "#fff",
}

const headerGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
  gap: 12,
}

const sectionTitleStyle = {
  fontWeight: 600,
  marginBottom: 8,
}

const labelStyle = {
  fontSize: 12,
  color: "#6b7280",
}

const valueStyle = {
  fontSize: 14,
  fontWeight: 500,
}

const tableWrapperStyle = {
  overflowX: "auto",
}

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  fontSize: 14,
}

const thStyle = {
  textAlign: "left",
  padding: "8px",
  borderBottom: "1px solid #e5e7eb",
  background: "#f9fafb",
  fontWeight: 600,
}

const tdStyle = {
  padding: "8px",
  borderBottom: "1px solid #f1f1f1",
}
