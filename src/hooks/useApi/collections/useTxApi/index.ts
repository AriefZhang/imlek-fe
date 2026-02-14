import useApi, { RequestOptions } from "../.."

export default function useTxApi() {
  const { request, requests } = useApi()

  return {
    // POST
    addTx: (options: RequestOptions) =>
      request(`transactions/create`, "POST", options, "addTx"),

    // GET
    getTxList: (options: RequestOptions) =>
      request(`transactions/all`, "GET", options, "getTxList"),
    getTxById: (id: number, options: RequestOptions) =>
      request(`transactions/${id}`, "GET", options, "getTxById"),
    summaryIncome: (options: RequestOptions) =>
      request(`transactions/income`, "GET", options, "summaryIncome"),
    voucherSummary: (options: RequestOptions) =>
      request(`transaction-vouchers/summary`, "GET", options, "voucherSummary"),
    itemTransactionSummary: (id: number, options: RequestOptions) =>
      request(
        `item-transactions/summary/stand/${id}`,
        "GET",
        options,
        "itemTransactionSummary"
      ),

    // PATCH
    updateTx: (id: number, options: RequestOptions) =>
      request(`transactions/${id}`, "PATCH", options, "updateTx"),

    // OTHERS
    requests,
  }
}
