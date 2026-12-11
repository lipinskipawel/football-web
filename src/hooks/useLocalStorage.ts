import { useCallback, useState } from "react";

/**
 * This is custom react hook.
 * It is used to store data in the localStorage.
 *
 * Its API looks similar to the useState react hook thus it is not
 * recommended to use it across many components.
 *
 * The returned value is `string` when initialValue is given,
 * and `string | undefined` otherwise.
 */
const useLocalStorage = <T extends string | undefined = undefined>(
  key: string,
  initialValue: T = undefined as T,
) => {
  const [storedValue, setStoredValue] = useState<string | T>(() => {
    try {
      return window.localStorage.getItem(key) ?? initialValue;
    } catch (error) {
      return initialValue;
    }
  });

  const setValue = useCallback(
    (value: string | ((prev: string | T) => string)) => {
      setStoredValue((prev) => {
        const valueToStore = value instanceof Function ? value(prev) : value;
        try {
          window.localStorage.setItem(key, valueToStore);
        } catch (error) {
          console.error(`Could not save "${key}" to localStorage`, error);
        }
        return valueToStore;
      });
    },
    [key],
  );

  return [storedValue, setValue] as const;
};

export default useLocalStorage;
