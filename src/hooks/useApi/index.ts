"use client"
import * as CryptoJS from "crypto-js"

import { useState, useCallback, useEffect, useRef } from "react"

import { apiFetch, ApiMethod, ApiOptions } from "../../api"
import { USER_LOGIN_DATA, STORAGE_SECRET_KEY } from "../../constants"

export type RequestState<T> = {
  data: T | null
  loading: boolean
  error: any
  progress?: number
}

export type RequestOptions = ApiOptions

const SECRET_KEY = STORAGE_SECRET_KEY

const getAccessToken = async () => {
  if (typeof window !== "undefined") {
    const encrypted = localStorage.getItem(USER_LOGIN_DATA)

    if (encrypted) {
      const decrypted = CryptoJS.AES.decrypt(
        encrypted as string,
        SECRET_KEY!
      ).toString(CryptoJS.enc.Utf8)

      const initial = JSON.parse(decrypted)
      return initial?.access_token
    }
  }

  return null
}

/**
 * A hook that provides a function to make API requests with aborting
 * and loading state management.
 *
 * @returns An object with two properties: `requests` and `request`.
 * `requests` is a Record<string, RequestState<T>> that stores the state of each request.
 * `request` is a function that makes an API request and updates the state of the request.
 * The function takes four parameters: `endpoint`, `method`, `options`, and `requestId`.
 * `endpoint` is the URL of the API endpoint to make the request to.
 * `method` is the HTTP method to use for the request (default is "GET").
 * `options` is an object with optional parameters for the request (e.g. body, params, onUploadProgress, onDownloadProgress).
 * `requestId` is an optional string to identify the request (default is the `endpoint`).
 */
export default function useApi<T = any>() {
  const [requests, setRequests] = useState<Record<string, RequestState<T>>>({})
  const abortControllers = useRef<Map<string, AbortController>>(new Map())

  const request = useCallback(
    async (
      endpoint: string,
      method: ApiMethod = "GET",
      options?: RequestOptions,
      requestId?: string
    ): Promise<T | undefined> => {
      const id = requestId ?? endpoint

      /**
       * If there is a previous request with the same ID, abort it
       */
      abortControllers.current.get(id)?.abort()

      const controller = new AbortController()
      abortControllers.current.set(id, controller)

      /**
       * Initialize request state
       */
      setRequests((prev) => ({
        ...prev,
        [id]: { data: null, loading: true, error: null, progress: 0 },
      }))

      try {
        /**
         * Get access token for header authorization
         */
        const token = await getAccessToken()

        /**
         * Make request
         */
        const res = await apiFetch<T>(endpoint, {
          method,
          body: options?.body,
          token: token || undefined,
          params: options?.params,
          signal: controller.signal,

          onUploadProgress: (e) => {
            if (!e.total) return
            const progress = Math.round((e.loaded / e.total) * 100)

            setRequests((prev) => ({
              ...prev,
              [id]: { ...prev[id], progress },
            }))

            options?.onUploadProgress?.(e)
          },

          onDownloadProgress: (e) => {
            if (!e.total) return
            const progress = Math.round((e.loaded / e.total) * 100)

            setRequests((prev) => ({
              ...prev,
              [id]: { ...prev[id], progress },
            }))

            options?.onDownloadProgress?.(e)
          },
        })

        /**
         * Update request state
         */
        setRequests((prev) => ({
          ...prev,
          [id]: { data: res, loading: false, error: null, progress: 100 },
        }))

        return res
      } catch (err: any) {
        if (["AbortError", "CanceledError"].includes(err.name)) return
        setRequests((prev) => ({
          ...prev,
          [id]: { data: null, loading: false, error: err },
        }))
        throw err
      } finally {
        abortControllers.current.delete(id)
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  )

  /**
   * Clean up on unmount
   */
  useEffect(() => {
    const controllers = abortControllers.current

    return () => {
      controllers.forEach((c) => c.abort())
      controllers.clear()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return { requests, request }
}
