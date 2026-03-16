import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseKey)

// Users table operations
export const users = {
  create: (data) => supabase.from('users').insert(data).select(),
  getAll: () => supabase.from('users').select('*').order('created_at', { ascending: false }),
  getById: (id) => supabase.from('users').select('*').eq('id', id).single(),
  update: (id, data) => supabase.from('users').update(data).eq('id', id).select(),
  delete: (id) => supabase.from('users').delete().eq('id', id)
}

// Chats table operations
export const chats = {
  create: (data) => supabase.from('chats').insert(data).select(),
  getByUserId: (userId) => supabase.from('chats').select('*').eq('user_id', userId),
  getById: (id) => supabase.from('chats').select('*').eq('id', id).single(),
  update: (id, data) => supabase.from('chats').update(data).eq('id', id).select(),
  delete: (id) => supabase.from('chats').delete().eq('id', id)
}

// Combined operations
export const getUserWithChats = (userId) => 
  supabase.from('users').select(`
    *,
    chats (*)
  `).eq('id', userId).single()
