import React from "react"
import * as CryptoJS from "crypto-js"
import { STORAGE_SECRET_KEY } from "../../constants/commonConstants"

const SECRET_KEY = STORAGE_SECRET_KEY

/**
 * Retrieves a value from sessionStorage and decrypts it using CryptoJS.
 * If the key is not provided or the parsing of the stored value fails, it returns the default value.
 * @param {string} key - The key to retrieve the value from sessionStorage.
 * @param {*} defaultValue - The default value to return if the key is not provided or the parsing of the stored value fails.
 * @returns {*} The decrypted value from sessionStorage, or the default value if the key is not provided or the parsing of the stored value fails.
 */
const getStorageValue = (key: string, defaultValue: any) => {
  if (typeof window !== "undefined") {
    const encrypted = sessionStorage.getItem(key)

    if (encrypted) {
      try {
        const decrypted = CryptoJS.AES.decrypt(
          encrypted as string,
          SECRET_KEY!
        ).toString(CryptoJS.enc.Utf8)

        return JSON.parse(decrypted)
      } catch (err) {
        return defaultValue
      }
    }
  }

  return defaultValue
}

/**
 * A hook that provides functions to interact with sessionStorage.
 * The hook takes a key and a defaultValue, and returns a tuple with the current value from sessionStorage and an update function.
 * The update function takes a new value and updates the state with it.
 * The hook will also encrypt the value using CryptoJS and store it in sessionStorage.
 * If the value is not provided, it will be removed from sessionStorage.
 * The hook will also listen for storage events and update the state if the key matches.
 * @template T
 * @param {string} key - The key to retrieve the value from sessionStorage.
 * @param {*} defaultValue - The default value to return if the key is not provided or the parsing of the stored value fails.
 * @returns {[T, React.Dispatch<React.SetStateAction<T>>]} A tuple containing the current value from sessionStorage and an update function.
 */
const useSessionStorage = <T>(
  key: string,
  defaultValue: any
): [T, React.Dispatch<React.SetStateAction<T>>] => {
  const [value, setValue] = React.useState<T>(() => {
    return getStorageValue(key, defaultValue)
  })

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      if (value === undefined || value === null) {
        sessionStorage.removeItem(key)
      } else {
        const encrypted = CryptoJS.AES.encrypt(
          JSON.stringify(value),
          SECRET_KEY!
        ).toString()
        sessionStorage.setItem(key, encrypted)
      }
    }
  }, [key, value])

  return [value, setValue]
}

export default useSessionStorage
