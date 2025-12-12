import React, { useEffect, useState } from "react";
import axios from "axios";

export default function AsyncAxios() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await axios.get("https://jsonplaceholder.typicode.com/posts/1");
        setData(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) return <div>Loading async data...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>Async Axios Data</h2>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
