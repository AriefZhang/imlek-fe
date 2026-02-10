import useApi, { RequestOptions } from "../.."

export default function useItemApi() {
  const { request, requests } = useApi()

  return {
    // GET
    getStandItems: (id: number, options: RequestOptions) =>
      request(`items/stand/${id}`, "GET", options, "getStandItems"),

    // POST
    addStandItem: (options: RequestOptions) =>
      request(`items/add`, "POST", options, "addStandItem"),

    // PATCH
    updateStandItem: (id: number, options: RequestOptions) =>
      request(`items/${id}`, "PATCH", options, "updateStandItem"),

    // OTHERS
    requests,
  }
}
