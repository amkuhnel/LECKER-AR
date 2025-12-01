'use client'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import Header from '@/components/common/Header'
import NavigationBar from '@/components/common/NavigationBar'
import Button from '@/components/common/Button'
import Input from '@/components/common/Input'
import type { Chat, ChatMessage, User } from '@/types'
import { formatRelativeTime } from '@/utils/format'

/**
 * Chats page component
 * 
 * Displays list of all chat conversations and allows messaging with any user.
 * 
 * @returns {JSX.Element} Chats page element
 * 
 * @example
 * ```tsx
 * // This page is automatically rendered at /chats route
 * ```
 */
export default function ChatsPage(): JSX.Element {
  const router = useRouter()
  const { user, isLoading: authLoading } = useAuth()
  const [chats, setChats] = useState<Chat[]>([])
  const [selectedChat, setSelectedChat] = useState<Chat | null>(null)
  const [message, setMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    // Wait for auth to finish loading before checking
    if (authLoading) return

    if (!user) {
      router.push('/login')
      return
    }

    // Load chats from localStorage
    const storedChats = JSON.parse(localStorage.getItem('lecker_chats') || '[]')
    setChats(storedChats)
  }, [user, authLoading, router])

  /**
   * Handle send message
   * 
   * @returns {Promise<void>}
   */
  const handleSendMessage = async (): Promise<void> => {
    if (!message.trim() || !selectedChat || !user) return

    setIsLoading(true)

    try {
      const newMessage: ChatMessage = {
        id: `msg-${Date.now()}`,
        chatId: selectedChat.id,
        senderId: user.id,
        content: message.trim(),
        timestamp: new Date(),
        isRead: false,
      }

      const updatedChats = chats.map((chat) => {
        if (chat.id === selectedChat.id) {
          return {
            ...chat,
            messages: [...chat.messages, newMessage],
            lastMessageAt: new Date(),
          }
        }
        return chat
      })

      setChats(updatedChats)
      localStorage.setItem('lecker_chats', JSON.stringify(updatedChats))
      setSelectedChat(updatedChats.find((c) => c.id === selectedChat.id) || null)
      setMessage('')
    } catch (err) {
      console.error('Error sending message:', err)
    } finally {
      setIsLoading(false)
    }
  }

  /**
   * Start new chat with user
   * 
   * @param {User} otherUser - User to start chat with
   * @returns {void}
   */
  const startNewChat = (otherUser: User): void => {
    if (!user) return

    const existingChat = chats.find(
      (chat) =>
        (chat.participant1Id === user.id && chat.participant2Id === otherUser.id) ||
        (chat.participant1Id === otherUser.id && chat.participant2Id === user.id)
    )

    if (existingChat) {
      setSelectedChat(existingChat)
    } else {
      const newChat: Chat = {
        id: `chat-${Date.now()}`,
        participant1Id: user.id,
        participant2Id: otherUser.id,
        messages: [],
        lastMessageAt: new Date(),
        otherParticipant: otherUser,
      }

      const updatedChats = [newChat, ...chats]
      setChats(updatedChats)
      localStorage.setItem('lecker_chats', JSON.stringify(updatedChats))
      setSelectedChat(newChat)
    }
  }

  // Show loading state while auth is loading
  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-text-secondary">Cargando...</p>
      </div>
    )
  }

  if (!user) {
    return <></>
  }

  // If chat is selected, show chat view
  if (selectedChat) {
    return (
      <div className="min-h-screen bg-background pb-20 flex flex-col">
        <Header
          title={selectedChat.otherParticipant.username}
          showMenu={false}
        />
        <button
          onClick={() => setSelectedChat(null)}
          className="absolute left-4 top-4 text-text hover:text-primary"
        >
          ←
        </button>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
          {selectedChat.messages.map((msg) => {
            const isOwnMessage = msg.senderId === user.id
            return (
              <div
                key={msg.id}
                className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[70%] rounded-lg px-4 py-2 ${
                    isOwnMessage
                      ? 'bg-primary text-white'
                      : 'bg-background-light text-text'
                  }`}
                >
                  <p className="text-sm">{msg.content}</p>
                  <p
                    className={`text-xs mt-1 ${
                      isOwnMessage ? 'text-white opacity-70' : 'text-text-secondary'
                    }`}
                  >
                    {formatRelativeTime(msg.timestamp)}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Message input */}
        <div className="px-4 py-3 bg-background-light border-t border-background-lighter">
          <div className="flex gap-2">
            <Input
              type="text"
              placeholder="Escribe un mensaje..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  handleSendMessage()
                }
              }}
              className="flex-1"
            />
            <Button
              variant="primary"
              onClick={handleSendMessage}
              disabled={!message.trim() || isLoading}
            >
              Enviar
            </Button>
          </div>
        </div>

        <NavigationBar />
      </div>
    )
  }

  // Chat list view
  return (
    <div className="min-h-screen bg-background pb-20">
      <Header title="Chats" />
      <div className="px-4 py-6">
        {chats.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-text-secondary mb-4">No tienes chats aún</p>
            <Button
              variant="primary"
              onClick={() => {
                // TODO: Show user search to start new chat
                alert('Funcionalidad de búsqueda de usuarios próximamente')
              }}
            >
              Iniciar nuevo chat
            </Button>
          </div>
        ) : (
          <div className="space-y-2">
            {chats.map((chat) => (
              <button
                key={chat.id}
                onClick={() => setSelectedChat(chat)}
                className="w-full flex items-center gap-4 p-4 bg-background-light rounded-lg hover:bg-background-lighter transition-colors text-left"
              >
                <div className="w-12 h-12 rounded-full bg-background-lighter flex items-center justify-center flex-shrink-0">
                  {chat.otherParticipant.profilePicture ? (
                    <img
                      src={chat.otherParticipant.profilePicture}
                      alt={chat.otherParticipant.username}
                      className="w-full h-full object-cover rounded-full"
                    />
                  ) : (
                    <span className="text-xl">👤</span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-text truncate">
                    {chat.otherParticipant.username}
                  </h3>
                  {chat.messages.length > 0 && (
                    <p className="text-sm text-text-secondary truncate">
                      {chat.messages[chat.messages.length - 1].content}
                    </p>
                  )}
                </div>
                {chat.messages.length > 0 && (
                  <p className="text-xs text-text-secondary flex-shrink-0">
                    {formatRelativeTime(chat.lastMessageAt)}
                  </p>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
      <NavigationBar />
    </div>
  )
}

