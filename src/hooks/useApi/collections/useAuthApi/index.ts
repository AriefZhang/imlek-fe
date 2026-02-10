import React from "react"

import useApi, { RequestOptions } from "../../../useApi"
import {} from "../../../../constants"

/**
 * A hook that provides an interface to the Auth API.
 *
 * The useAuthApi hook provides a set of functions to interact with the Auth API.
 * These functions include getting the user data, logging in, logging out, resetting
 * the password, and refreshing the access token.
 *
 * @returns {Object} - An object containing the functions to interact with the Auth API.
 */
export default function useAuthApi() {
  const { request, requests } = useApi()

  return {
    // OTHERS
    requests,
  }
}
