import { supabase } from "@/lib/supabaseClient"

export default function TestPage({ users, error }) {
  if (error) {
    return <div>Error: {error}</div>
  }

  return (
    <div>
      <h1>Users Table</h1>
      <pre>{JSON.stringify(users, null, 2)}</pre>
    </div>
  )
}

export async function getServerSideProps() {
  // Try to fetch from a "users" table
  const { data, error } = await supabase.from("users").select("*")
  return {
    props: {
      users: data || [],
      error: error ? error.message : null,
    },
  }
}
