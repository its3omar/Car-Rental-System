// src/hooks/useFetch.js
import { useState, useEffect, useCallback } from 'react';

/**
 * Calls asyncFn on mount (and whenever deps change) and tracks loading / error / data.
 */
export function useFetch(asyncFn, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await asyncFn();
      if (result.success) {
        setData(result.data);
      } else {
        setError(result.message || 'Failed to load data.');
      }
    } catch (err) {
      setError(err.message || 'Unexpected error.');
    } finally {
      setLoading(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => { fetch(); }, [fetch]);

  return { data, loading, error, refetch: fetch };
}
