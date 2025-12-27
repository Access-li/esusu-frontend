"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabaseClient";

export default function TestPage() {
  const [data, setData] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadMessages() {
      const { data, error } = await supabase.from("messages").select("*");

      if (error) {
        setError(error.message);
      } else {
        setData(data || []);
      }
    }

    loadMessages();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Supabase connection test</h1>
      {error && <pre style={{ color: "red" }}>Error: {error}</pre>}
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
