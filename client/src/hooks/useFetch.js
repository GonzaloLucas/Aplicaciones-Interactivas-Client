import { useEffect, useState } from "react";

export default function useFetch(service) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(Boolean(service));
  const [error, setError] = useState("");
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let active = true;

    function load() {
      setError("");
      if (!service) {
        setData(null);
        setLoading(false);
        return;
      }
      setLoading(true);
      Promise.resolve()
        .then(() => service())
        .then((result) => {
          if (active) setData(result);
        })
        .catch((err) => {
          if (active) {
            setData(null);
            setError(err.message);
          }
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    }

    load();
    return () => {
      active = false;
    };
  }, [service, version]);

  function reload() {
    if (!service) return;
    setLoading(true);
    setVersion((current) => current + 1);
  }

  return { data, loading, error, reload };
}
