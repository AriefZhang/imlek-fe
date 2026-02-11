import React from "react"
import { useNavigate, useParams } from "react-router-dom"
import { useTxApi } from "../../../hooks/useApi/collections"
import {
  Skeleton,
  HistoryRowSkeleton,
} from "../../../component/Loading/Skeleton"
import { formatRupiah } from "../../../helper"

function Info({ label, value, className }) {
  return (
    <div className={className}>
      <div style={labelStyle}>{label}</div>
      <div style={valueStyle}>{value}</div>
    </div>
  )
}

export default function HistoryDetail() {
  const navigate = useNavigate()
  const { id } = useParams()

  const { getTxById, requests } = useTxApi()
  const reqGetTxById = requests["getTxById"]

  const [tx, setTx] = React.useState(null)

  const getTx = async () => {
    const res = await getTxById(Number(id))
    if (!res.data) return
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
          <div className='grid grid-cols-2 gap-y-1'>
            {reqGetTxById?.loading && (
              <Skeleton height={80} className={"col-span-2"} />
            )}
            {!reqGetTxById?.loading && (
              <>
                <Info
                  label='Transaction ID:'
                  value={tx?.id}
                  className={"col-span-1 flex items-center gap-1"}
                />
                <Info
                  label='Payment Method:'
                  value={tx?.paymentMethod}
                  className={"col-span-1 flex items-center gap-1"}
                />
                <Info
                  label='Total:'
                  value={`${formatRupiah(tx?.totalAmount)}`}
                  className={"col-span-1 flex items-center gap-1"}
                />
                <Info
                  label='Date:'
                  value={new Date(tx?.createdAt).toLocaleString()}
                  className={"col-span-2 flex items-center gap-1"}
                />
                <Info
                  label='Cashier:'
                  value={tx?.metadata?.cashier?.email || "-"}
                  className={"col-span-2 flex items-center gap-1"}
                />
              </>
            )}
          </div>
        </div>

        {/* Items */}
        <div style={cardStyle} className='mt-2'>
          <div style={sectionTitleStyle}>Items</div>

          {reqGetTxById?.loading && (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              {Array.from({ length: 2 }).map((_, i) => (
                <HistoryRowSkeleton key={i} />
              ))}
            </div>
          )}

          {!reqGetTxById?.loading && (
            <div style={tableWrapperStyle}>
              {tx?.itemTransactions?.map((row) => (
                <div
                  key={row.id}
                  className='py-1 grid grid-cols-8 items-center border-b-1 border-gray-200'
                >
                  <div className='col-span-3 text-xs'>
                    Code: {row.item.code}
                  </div>
                  <div className='col-span-5 text-xs'>
                    Name: {row.item.name}
                  </div>
                  <div className='col-span-3 text-xs'>
                    Price: {formatRupiah(row.item.price)}
                  </div>
                  <div className='col-span-2 text-xs'>Q'ty: {row.quantity}</div>
                  <div className='col-span-3 text-xs font-bold'>
                    Total: {formatRupiah(row.totalAmountPerItem)}
                  </div>
                </div>
              ))}
            </div>
          )}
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
