import React from "react"
import { useNavigate } from "react-router"
import { useTxApi } from "../../../hooks/useApi/collections"
import { formatRupiah } from "../../../helper"
import { Skeleton } from "../../../component/Loading/Skeleton"

export default function Income() {
  const navigate = useNavigate()
  const [summary, setSummary] = React.useState([])
  const [loading, setLoading] = React.useState(false)
  const [voucherLoading, setVoucherLoading] = React.useState(false)
  const [voucherData, setVoucherData] = React.useState([])

  const { summaryIncome, voucherSummary } = useTxApi()

  const grandTotalCash = React.useMemo(() => {
    return summary.reduce((a, b) => a + Number(b.totalCash), 0)
  }, [summary])

  const grandTotal = React.useMemo(() => {
    return summary.reduce((a, b) => a + Number(b.totalIncome), 0)
  }, [summary])

  const grandTotalVoucher = React.useMemo(() => {
    return summary.reduce((a, b) => a + Number(b.totalVoucher), 0)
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

  const getVoucherSummary = async () => {
    setVoucherLoading(true)
    try {
      const res = await voucherSummary()
      if (!res?.data) return
      setVoucherData(res.data)
    } catch (error) {
      alert(error.message)
    } finally {
      setVoucherLoading(false)
    }
  }

  React.useEffect(() => {
    getSummary()
    getVoucherSummary()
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
            {summary.map((item, index) => (
              <div
                key={item.paymentMethod + index}
                className='grid grid-cols-8 text-sm py-2 border-b-1 border-gray-200'
              >
                <div className='col-span-4'>
                  Methods:{" "}
                  <span className='font-bold'>{item.paymentMethod}</span>
                </div>
                <div className='col-span-4'>
                  Transactions:{" "}
                  <span className='font-bold'>{item.totalTx}</span>
                </div>
                <div className='col-span-8'>
                  {item.paymentMethod.toLowerCase() === "cash"
                    ? "Cash"
                    : "QRIS Payment"}
                  :{" "}
                  <span className='font-bold'>
                    {formatRupiah(item.totalCash ?? 0)}
                  </span>
                </div>
                <div className='col-span-8'>
                  Income:{" "}
                  <span className='font-bold'>
                    {formatRupiah(item.totalIncome ?? 0)}
                  </span>
                </div>
                <div className='col-span-8'>
                  Voucher:{" "}
                  <span className='font-bold'>
                    {formatRupiah(item.totalVoucher ?? 0)}
                  </span>
                </div>
                <div className='col-span-8'>
                  Unused voucher value:{" "}
                  <span className='font-bold'>
                    {formatRupiah(
                      Number(item.totalCash ?? 0) +
                        Number(item.totalVoucher ?? 0) -
                        Number(item.totalIncome ?? 0)
                    )}
                  </span>
                </div>
              </div>
            ))}

            {!summary.length && !loading && (
              <div className='grid grid-cols-4 text-sm py-2 border-b-1 border-gray-200'>
                <div className='col-span-4 text-center'>No data</div>
              </div>
            )}

            {!voucherData.length && (
              <div className='grid grid-cols-4 text-sm py-2 border-b-1 border-gray-200'>
                <div className='col-span-4 text-center'>No Voucher data</div>
              </div>
            )}

            {!!voucherData.length && (
              <div className='text-sm py-2 border-b-1 border-gray-200'>
                {voucherData.map((item, index) => (
                  <div key={item.code + index} className='flex gap-1'>
                    <div>{item.name}:</div>
                    <div className='font-bold'>{item.totalvoucher} pcs</div>
                  </div>
                ))}
                <div className='flex items-center gap-1'>
                  Total voucher value:{" "}
                  <span className='font-bold'>
                    {formatRupiah(grandTotalVoucher)}
                  </span>
                </div>
              </div>
            )}

            <div className='grid grid-cols-2 text-sm py-2 font-bold'>
              <div>Total Cash + QRIS:</div>
              <div>{formatRupiah(grandTotalCash)}</div>
            </div>
            <div className='grid grid-cols-2 text-sm pb-2 font-bold'>
              <div>Grand Total:</div>
              <div>{formatRupiah(grandTotal)}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
