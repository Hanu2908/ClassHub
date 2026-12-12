import { useEffect, useState } from 'react';

/**
 * Debounces a rapidly changing value by the specified delay in milliseconds.
 * Empty string values reset immediately without waiting for the timer so clearing
 * search inputs restores the full view right away.
 */
export function useDebounce<T>(value: T, delay = 300): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    if (typeof value === 'string' && value.length === 0) {
      setDebouncedValue(value);
      return;
    }

    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  if (typeof value === 'string' && value.length === 0) {
    return value;
  }

  return debouncedValue;
}
