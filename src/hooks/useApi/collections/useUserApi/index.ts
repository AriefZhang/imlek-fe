import { ResponseApi, UserData } from "@types"
import useApi, { RequestOptions } from "../../index"
import { GET_USER_DATA, UPDATE_USER_DATA } from "@constants"

export default function useUserApi() {
  const { requests, request } = useApi()

  return {
    // GET
    getUserData: (opts?: RequestOptions): Promise<ResponseApi<UserData>> =>
      request(`/users/me`, "GET", opts, GET_USER_DATA), // move to useAuthApi
    // PATCH
    updateUserData: (opts: RequestOptions): Promise<void> =>
      request(`/users`, "PATCH", opts, UPDATE_USER_DATA), // move to useAuthApi
    requests,
  }
}
