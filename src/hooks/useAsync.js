import { useEffect, useState } from 'react';

// `load` must be stable (defined outside the component or wrapped in useCallback).
export default function useAsync(load) {
  // `load` is saved with its result, so we know which request it answers
  const [result, setResult] = useState({
    load: null,
    data: null,
    status: 'loading',
    error: null,
  });

  useEffect(() => {
    let ignore = false;

    load()
      .then((data) => {
        if (!ignore) setResult({ load, data, status: 'success', error: null });
      })
      .catch((error) => {
        if (!ignore) setResult({ load, data: null, status: 'error', error });
      });

    return () => {
      ignore = true;
    };
  }, [load]);

  // The result is for an older request: keep its data, but say we're loading
  if (result.load !== load) {
    return { data: result.data, status: 'loading', error: null };
  }
  return { data: result.data, status: result.status, error: result.error };
}
