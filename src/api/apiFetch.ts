import apiClient from "./apiClient"
import { AxiosRequestConfig } from "axios"

export type ApiMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE"

export interface ApiOptions extends AxiosRequestConfig {
  method?: ApiMethod
  body?: any
  token?: string | null
  headers?: Record<string, string>
  signal?: AbortSignal
}

/**
 * Makes an API request to the specified endpoint with the given options.
 *
 * @template T The type of the response data.
 * @param {string} endpoint The API endpoint to request.
 * @param {ApiOptions} [options] The options for the request.
 * @returns {Promise<T>} A promise that resolves to the response data.
 */
export async function apiFetch<T>(
  endpoint: string,
  options: ApiOptions = {}
): Promise<T> {
  const { method = "GET", body, token, headers = {}, ...rest } = options

  try {
    const isFormData =
      typeof FormData !== "undefined" && body instanceof FormData

    const res = await apiClient.request<T>({
      url: endpoint,
      method,
      data: isFormData ? body : JSON.stringify(body),
      headers: {
        ...(isFormData ? {} : { "Content-Type": "application/json" }),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...headers,
      },
      ...rest,
    })

    return res.data
  } catch (err: any) {
    throw {
      status: err.response?.status,
      message: err.response?.data?.message || err.message,
      data: err.response?.data,
      name: err.name,
    }
  }
}
