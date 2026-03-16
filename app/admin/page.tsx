"use client";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";

export default function AdminPanel() {
  const [allUsers, setAllUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [newUserName, setNewUserName] = useState("");
  const [newUserEmail, setNewUserEmail] = useState("");
  const [newChatTitle, setNewChatTitle] = useState("");

  const supabase = createClient();

  // Users table operations
  const users = {
    create: (data) => supabase.from('users').insert(data).select(),
    getAll: () => supabase.from('users').select('*').order('created_at', { ascending: false }),
    getById: (id) => supabase.from('users').select('*').eq('id', id).single(),
    update: (id, data) => supabase.from('users').update(data).eq('id', id).select(),
    delete: (id) => supabase.from('users').delete().eq('id', id)
  };

  // Chats table operations
  const chats = {
    create: (data) => supabase.from('chats').insert(data).select(),
    getByUserId: (userId) => supabase.from('chats').select('*').eq('user_id', userId),
    getById: (id) => supabase.from('chats').select('*').eq('id', id).single(),
    update: (id, data) => supabase.from('chats').update(data).eq('id', id).select(),
    delete: (id) => supabase.from('chats').delete().eq('id', id)
  };

  // Combined operations
  const getUserWithChats = (userId) => 
    supabase.from('users').select(`
      *,
      chats (*)
    `).eq('id', userId).single();

export default function AdminPanel() {
  const [allUsers, setAllUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [newUserName, setNewUserName] = useState("");
  const [newUserEmail, setNewUserEmail] = useState("");
  const [newChatTitle, setNewChatTitle] = useState("");

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    const { data } = await users.getAll();
    setAllUsers(data || []);
  };

  const loadUserChats = async (userId) => {
    const { data } = await getUserWithChats(userId);
    setSelectedUser(data);
  };

  const createUser = async () => {
    if (!newUserName || !newUserEmail) return;
    await users.create({ name: newUserName, email: newUserEmail });
    setNewUserName("");
    setNewUserEmail("");
    loadUsers();
  };

  const createChat = async () => {
    if (!newChatTitle || !selectedUser) return;
    await chats.create({
      user_id: selectedUser.id,
      title: newChatTitle,
      content: "",
    });
    setNewChatTitle("");
    loadUserChats(selectedUser.id);
  };

  const deleteUser = async (userId) => {
    await users.delete(userId);
    setSelectedUser(null);
    loadUsers();
  };

  const deleteChat = async (chatId) => {
    await chats.delete(chatId);
    loadUserChats(selectedUser.id);
  };

  return (
    <div style={{ padding: "20px", display: "flex", gap: "40px" }}>
      {/* Users Panel */}
      <div style={{ flex: 1 }}>
        <h2>Users</h2>

        {/* Add User */}
        <div
          style={{
            marginBottom: "20px",
            padding: "15px",
            border: "1px solid #ccc",
          }}
        >
          <h3>Add New User</h3>
          <input
            placeholder="Name"
            value={newUserName}
            onChange={(e) => setNewUserName(e.target.value)}
            style={{ display: "block", margin: "5px 0", padding: "8px" }}
          />
          <input
            placeholder="Email"
            value={newUserEmail}
            onChange={(e) => setNewUserEmail(e.target.value)}
            style={{ display: "block", margin: "5px 0", padding: "8px" }}
          />
          <button
            onClick={createUser}
            style={{ padding: "8px 16px", marginTop: "10px" }}
          >
            Add User
          </button>
        </div>

        {/* Users List */}
        <div>
          {allUsers.map((user) => (
            <div
              key={user.id}
              style={{
                padding: "10px",
                border: "1px solid #eee",
                margin: "5px 0",
              }}
            >
              <strong>{user.name}</strong> - {user.email}
              <div style={{ marginTop: "5px" }}>
                <button
                  onClick={() => loadUserChats(user.id)}
                  style={{ marginRight: "10px" }}
                >
                  View Chats
                </button>
                <button
                  onClick={() => deleteUser(user.id)}
                  style={{ color: "red" }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chats Panel */}
      <div style={{ flex: 1 }}>
        <h2>Chats</h2>

        {selectedUser ? (
          <>
            <h3>Chats for {selectedUser.name}</h3>

            {/* Add Chat */}
            <div
              style={{
                marginBottom: "20px",
                padding: "15px",
                border: "1px solid #ccc",
              }}
            >
              <input
                placeholder="Chat Title"
                value={newChatTitle}
                onChange={(e) => setNewChatTitle(e.target.value)}
                style={{
                  display: "block",
                  margin: "5px 0",
                  padding: "8px",
                  width: "200px",
                }}
              />
              <button
                onClick={createChat}
                style={{ padding: "8px 16px", marginTop: "10px" }}
              >
                Add Chat
              </button>
            </div>

            {/* Chats List */}
            <div>
              {selectedUser.chats?.map((chat) => (
                <div
                  key={chat.id}
                  style={{
                    padding: "10px",
                    border: "1px solid #eee",
                    margin: "5px 0",
                  }}
                >
                  <strong>{chat.title}</strong>
                  <div style={{ fontSize: "12px", color: "#666" }}>
                    {new Date(chat.created_at).toLocaleDateString()}
                  </div>
                  <button
                    onClick={() => deleteChat(chat.id)}
                    style={{ color: "red", marginTop: "5px" }}
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </>
        ) : (
          <p>Select a user to view their chats</p>
        )}
      </div>
    </div>
  );
}
