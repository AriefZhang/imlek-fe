import React from "react"
import * as CryptoJS from "crypto-js"

import { STORAGE_SECRET_KEY } from "../../constants/commonConstants"

const SECRET_KEY = STORAGE_SECRET_KEY

/**
 * Retrieves a value from localStorage and decrypts it using CryptoJS.
 * If the key is not provided or the parsing of the stored value fails, it returns the default value.
 * @param {string} key - The key to retrieve the value from localStorage.
 * @param {*} defaultValue - The default value to return if the key is not provided or the parsing of the stored value fails.
 * @returns {*} The decrypted value from localStorage, or the default value if the key is not provided or the parsing of the stored value fails.
 */
const getStorageValue = (key: string, defaultValue: any) => {
  if (typeof window !== "undefined") {
    const encrypted = localStorage.getItem(key)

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
 * A hook that provides functions to interact with localStorage.
 * It encrypts the values using CryptoJS and stores them in localStorage.
 * It also retrieves the values from localStorage, decrypts them using CryptoJS, and returns them.
 * If the key is not provided or the parsing of the stored value fails, it returns the default value.
 * @param {string} key - The key to retrieve the value from localStorage.
 * @param {*} defaultValue - The default value to return if the key is not provided or the parsing of the stored value fails.
 * @returns {[T, React.Dispatch<React.SetStateAction<T>>]} An array containing the decrypted value from localStorage and an update function.
 * @example
 * const [count, setCount] = useLocalStorage<number>("count", 0)
 * setCount(count + 1)
 */
const useLocalStorage = <T>(
  key: string,
  defaultValue: any
): [T, React.Dispatch<React.SetStateAction<T>>] => {
  const [value, setValue] = React.useState<T>(() => {
    return getStorageValue(key, defaultValue)
  })

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      if (value === undefined || value === null) {
        localStorage.removeItem(key)
      } else {
        const encrypted = CryptoJS.AES.encrypt(
          JSON.stringify(value),
          SECRET_KEY!
        ).toString()
        localStorage.setItem(key, encrypted)
      }
    }
  }, [key, value])

  return [value, setValue]
}

export default useLocalStorage
