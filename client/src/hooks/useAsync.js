// src/hooks/useAsync.js
import { useState, useCallback } from 'react';

/**
 * Manages loading / error / data state for any async function.
 * @param {Function} asyncFn  - The async function to call
 * @returns {{ execute, data, loading, error, reset }}
 */
export function useAsync(asyncFn) {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  const execute = useCallback(
    async (...args) => {
      setLoading(true);
      setError(null);
      try {
        const result = await asyncFn(...args);
        if (result.success) {
          setData(result.data);
          return result;
        } else {
          setError(result.message || 'An error occurred.');
          return result;
        }
      } catch (err) {
        setError(err.message || 'Unexpected error.');
        return { success: false, message: err.message };
      } finally {
        setLoading(false);
      }
    },
    [asyncFn]
  );

  const reset = useCallback(() => {
    setData(null);
    setError(null);
    setLoading(false);
  }, []);

  return { execute, data, loading, error, reset };
}
