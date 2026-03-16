import { useState, useEffect } from 'react'
import { users, chats, getUserWithChats } from '../lib/supabase'

export default function UserChats({ userId }) {
  const [userData, setUserData] = useState(null)

  useEffect(() => {
    loadUserData()
  }, [userId])

  const loadUserData = async () => {
    const { data } = await getUserWithChats(userId)
    setUserData(data)
  }

  const addChat = async (title, content) => {
    await chats.create({ user_id: userId, title, content })
    loadUserData()
  }

  const deleteChat = async (chatId) => {
    await chats.delete(chatId)
    loadUserData()
  }

  if (!userData) return <div>Loading...</div>

  return (
    <div>
      <h2>{userData.name}</h2>
      <div>
        {userData.chats.map(chat => (
          <div key={chat.id}>
            <h3>{chat.title}</h3>
            <button onClick={() => deleteChat(chat.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  )
}
