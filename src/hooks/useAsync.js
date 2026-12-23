import { useEffect, useState } from 'react';

// `load` must be stable (defined outside the component or wrapped in useCallback).
export default function useAsync(load) {
  const [state, setState] = useState({ data: null, status: 'loading', error: null });

  useEffect(() => {
    let ignore = false;
    setState((current) => ({ ...current, status: 'loading', error: null }));

    load()
      .then((data) => {
        if (!ignore) setState({ data, status: 'success', error: null });
      })
      .catch((error) => {
        if (!ignore) setState({ data: null, status: 'error', error });
      });

    return () => {
      ignore = true;
    };
  }, [load]);

  return state;
}
