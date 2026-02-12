import React from "react"
import { useNavigate } from "react-router"
import { useTxApi } from "../../../hooks/useApi/collections"
import { formatRupiah } from "../../../helper"
import { Skeleton } from "../../../component/Loading/Skeleton"

export default function Income() {
  const navigate = useNavigate()
  const [summary, setSummary] = React.useState([])
  const [loading, setLoading] = React.useState(false)

  const { summaryIncome } = useTxApi()

  const grandTotal = React.useMemo(() => {
    return summary.reduce((a, b) => a + Number(b.totalIncome), 0)
  }, [summary])

  const getSummary = async () => {
    setLoading(true)
    try {
      const res = await summaryIncome()
      if (!res?.data) return
      setSummary(res.data)
    } catch (error) {
      alert(error.message)
    } finally {
      setLoading(false)
    }
  }

  React.useEffect(() => {
    getSummary()
  }, [])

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

        {loading && <Skeleton height={80} />}

        {!loading && (
          <div
            style={{
              overflowY: "auto",
              maxHeight: 400,
            }}
          >
            <div className='grid grid-cols-4 text-sm py-2 border-b-1 border-gray-200'>
              <div>Method</div>
              <div>Total Tx</div>
              <div className='col-span-2'>Total Income</div>
            </div>

            {summary.map((item, index) => (
              <div
                key={item.paymentMethod + index}
                className='grid grid-cols-4 text-sm py-2 border-b-1 border-gray-200'
              >
                <div>{item.paymentMethod}</div>
                <div>{item.totalTx}</div>
                <div className='col-span-2'>
                  {formatRupiah(item.totalIncome)}
                </div>
              </div>
            ))}

            {!summary.length && !loading && (
              <div className='grid grid-cols-4 text-sm py-2 border-b-1 border-gray-200'>
                <div className='col-span-4 text-center'>No data</div>
              </div>
            )}

            <div className='grid grid-cols-2 text-sm py-2 font-bold'>
              <div>Grand Total:</div>
              <div>{formatRupiah(grandTotal)}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
