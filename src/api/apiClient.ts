import axios from "axios"

import { SERVER_URI } from "../constants"

/**
 * create axios client
 */
const apiClient = axios.create({
  baseURL: SERVER_URI,
  withCredentials: false,
})

export default apiClient
