import React from "react"

export type Timer = ReturnType<typeof setTimeout>
export type SomeFunction = (...args: any[]) => void

/**
 *
 * @param func The original, non debounced function (You can pass any number of args to it)
 * @param delay The delay (in ms) for the function to return
 * @returns The debounced function, which will run only if the debounced function has not been called in the last (delay) ms
 *
 * example:
 * const requestDebounce = useDebounce(() => ... some Func ...)
 *
 * const handleChangeInput = (event) => {
 *   setState(() => event.target.value)
 *   requestDebounce()
 * }
 */
export default function useDebounce<Func extends SomeFunction>(
  func: Func,
  delay = 1000
) {
  const timerRef = React.useRef<Timer>(undefined)

  /**
   * Clears the timer when the component unmounts
   */
  React.useEffect(() => {
    return () => {
      if (!timerRef.current) return
      clearTimeout(timerRef.current)
    }
  }, [])

  /**
   * Runs the function only if the debounced function has not been called in the last (delay) ms
   */
  const debouncedFunction = ((...args) => {
    const newTimer = setTimeout(() => {
      func(...args)
    }, delay)
    clearTimeout(timerRef.current)
    timerRef.current = newTimer
  }) as Func

  /**
   * Clears the timer
   */
  const clearTimer = React.useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current)
  }, [])

  return { clearTimer, debouncedFunction }
}

/**
 * @param searchFn The function to run with the debounced search input
 * @param delay The delay (in ms) for the function to return
 * @returns The debounced function, which will run only if the debounced function has not been called in the last (delay) ms
 *
 * example:
 * const requestDebounce = useDebounceWithSearchInput((keyword) => ... some Func ...)
 * const handleChangeInput = (event) => {
 *   setState(() => event.target.value)
 *   requestDebounce()
 * }
 */
export function useDebounceWithSearchInput<T>(
  searchFn: (keyword: string, signal: AbortSignal) => Promise<T | undefined>,
  delay = 1500
) {
  const [value, setValue] = React.useState("")
  const abortRef = React.useRef<AbortController | null>(null)
  const valueRef = React.useRef("") // always latest search value

  /**
   * Runs the search function with the latest search value
   * @returns The result of the search function
   */
  const runSearch = React.useCallback(async () => {
    const controller = new AbortController()
    abortRef.current?.abort()
    abortRef.current = controller

    const result = await searchFn(valueRef.current, controller.signal)
    return result
  }, [searchFn])

  const { clearTimer, debouncedFunction } = useDebounce(runSearch, delay)

  /**
   * Called when the search input value changes.
   * If the new value is >= 2 characters long, it will trigger the debounced search function.
   * If the new value is empty, it will trigger the debounced search function to reset the state.
   * If the new value is between 1 and 2 characters long (inclusive), it will cancel the current debounced search function.
   * @param {React.ChangeEvent<HTMLInputElement>} e - The change event
   */
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value
    setValue(newValue)
    valueRef.current = newValue

    if (newValue.length >= 2) {
      /**
       * If the new value is >= 2 characters long, it will trigger the debounced search function
       */
      debouncedFunction()
    } else if (newValue.length === 0) {
      /**
       * If the new value is empty, it will trigger the debounced search function to reset the state
       */
      debouncedFunction()
    } else {
      /**
       * If the new value is between 1 and 2 characters long (inclusive), it will cancel the current debounced search function
       */
      clearTimer()
    }
  }

  /**
   * When the component unmounts, it will abort the current debounced search function
   */
  React.useEffect(() => {
    return () => abortRef.current?.abort()
  }, [])

  return { value, onChange, cancel: clearTimer }
}
