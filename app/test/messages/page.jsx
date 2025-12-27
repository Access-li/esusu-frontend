import { createClient } from '@supabase/supabase-js'

// Reuse your client
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
)

export default async function MessagesPage() {
  // Fetch messages
  const { data: messages, error } = await supabase
    .from('messages')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error(error)
    return <div>Failed to load messages</div>
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Messages</h1>
      <ul>
        {messages.map((msg) => (
          <li key={msg.id}>
            {msg.content} ({new Date(msg.created_at).toLocaleString()})
          </li>
        ))}
      </ul>
    </div>
  )
}
