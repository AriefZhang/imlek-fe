import useApi, { RequestOptions } from "../../../useApi"

export default function useAuthApi() {
  const { request, requests } = useApi()

  return {
    // POST
    login: (options: RequestOptions) =>
      request("users/signin", "POST", options, "login"),
    addAdmin: (options: RequestOptions) =>
      request("users/create", "POST", options, "addAdmin"),

    // GET
    getMyData: (options: RequestOptions) =>
      request("users/me", "GET", options, "getMyData"),

    // OTHERS
    requests,
  }
}
