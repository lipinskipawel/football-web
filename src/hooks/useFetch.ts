import { useState, useEffect } from "react";

type FetchState<T> = {
  data: T | null;
  isPending: boolean;
  error: string | null;
};

const useFetch = <T = unknown>(url: string): FetchState<T> => {
  const [data, setData] = useState<T | null>(null);
  const [isPending, setIsPending] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const abort = new AbortController();

    fetch(url, { signal: abort.signal })
      .then((res) => {
        if (!res.ok) {
          throw Error("Could not fetch the data for that resource");
        }
        return res.json() as Promise<T>;
      })
      .then((data) => {
        setData(data);
        setIsPending(false);
        setError(null);
      })
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }
        setError(err instanceof Error ? err.message : String(err));
        setIsPending(false);
      });

    return () => abort.abort();
  }, [url]);

  return { data, isPending, error };
};

export default useFetch;
