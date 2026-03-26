import { useEffect, useState } from 'react'
import { io, Socket } from 'socket.io-client'
import { Users, MessageSquare, FileText, Plus, Send } from 'lucide-react'
import './App.css'

interface WorkspaceMember {
  userId: string
  socketId: string
}

interface Message {
  userId: string
  message: string
  timestamp: Date
}

function App() {
  const [socket, setSocket] = useState<Socket | null>(null)
  const [workspaceId, setWorkspaceId] = useState('ws-default')
  const [userId, setUserId] = useState(`user-${Math.random().toString(36).substr(2, 9)}`)
  const [members, setMembers] = useState<string[]>([])
  const [messages, setMessages] = useState<Message[]>([])
  const [inputMessage, setInputMessage] = useState('')
  const [documentContent, setDocumentContent] = useState('')
  const [isConnected, setIsConnected] = useState(false)

  useEffect(() => {
    const newSocket = io(process.env.VITE_SERVER_URL || 'http://localhost:3000')

    newSocket.on('connect', () => {
      setIsConnected(true)
      newSocket.emit('join-workspace', workspaceId, userId)
    })

    newSocket.on('user-joined', (data) => {
      setMembers(data.members)
    })

    newSocket.on('user-left', (data) => {
      setMembers(data.members)
    })

    newSocket.on('new-message', (data) => {
      setMessages(prev => [...prev, data])
    })

    newSocket.on('document-updated', (data) => {
      setDocumentContent(data.content)
    })

    newSocket.on('disconnect', () => {
      setIsConnected(false)
    })

    setSocket(newSocket)

    return () => {
      newSocket.disconnect()
    }
  }, [workspaceId, userId])

  const handleSendMessage = () => {
    if (inputMessage.trim() && socket) {
      socket.emit('message', workspaceId, inputMessage)
      setInputMessage('')
    }
  }

  const handleDocumentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const content = e.target.value
    setDocumentContent(content)
    if (socket) {
      socket.emit('document-update', workspaceId, 'doc-1', content)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      {/* Header */}
      <header className="bg-slate-800/50 border-b border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white">FlowState</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className={`px-3 py-1 rounded-full text-sm font-medium ${isConnected ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
              {isConnected ? '● Connected' : '● Disconnected'}
            </div>
            <div className="text-slate-400 text-sm">
              ID: {userId.slice(0, 8)}...
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar - Members */}
          <div className="lg:col-span-1">
            <div className="bg-slate-800/50 rounded-lg border border-slate-700 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Users className="w-5 h-5 text-blue-400" />
                <h2 className="text-lg font-semibold text-white">Members</h2>
              </div>
              <div className="space-y-2">
                {members.length === 0 ? (
                  <p className="text-slate-400 text-sm">No members yet</p>
                ) : (
                  members.map((member, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-2 rounded bg-slate-700/50">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-slate-300">{member}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Document Editor */}
            <div className="bg-slate-800/50 rounded-lg border border-slate-700 p-6">
              <div className="flex items-center gap-2 mb-4">
                <FileText className="w-5 h-5 text-purple-400" />
                <h2 className="text-lg font-semibold text-white">Collaborative Document</h2>
              </div>
              <textarea
                value={documentContent}
                onChange={handleDocumentChange}
                placeholder="Start typing... Changes are shared in real-time with all members"
                className="w-full h-64 bg-slate-900 text-white rounded border border-slate-600 p-4 focus:outline-none focus:border-blue-500 resize-none"
              />
            </div>

            {/* Chat */}
            <div className="bg-slate-800/50 rounded-lg border border-slate-700 p-6">
              <div className="flex items-center gap-2 mb-4">
                <MessageSquare className="w-5 h-5 text-green-400" />
                <h2 className="text-lg font-semibold text-white">Chat</h2>
              </div>

              <div className="bg-slate-900 rounded border border-slate-600 h-64 overflow-y-auto p-4 mb-4 space-y-3">
                {messages.length === 0 ? (
                  <p className="text-slate-500 text-sm text-center py-8">No messages yet. Start the conversation!</p>
                ) : (
                  messages.map((msg, idx) => (
                    <div key={idx} className="flex gap-2">
                      <div className="flex-shrink-0">
                        <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-xs text-white font-bold">
                          {msg.userId.charAt(0).toUpperCase()}
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-slate-300">{msg.userId}</span>
                          <span className="text-xs text-slate-500">
                            {new Date(msg.timestamp).toLocaleTimeString()}
                          </span>
                        </div>
                        <p className="text-slate-300 text-sm mt-1">{msg.message}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Type a message..."
                  className="flex-1 bg-slate-900 text-white rounded border border-slate-600 px-4 py-2 focus:outline-none focus:border-blue-500"
                />
                <button
                  onClick={handleSendMessage}
                  className="bg-blue-600 hover:bg-blue-700 text-white rounded px-4 py-2 flex items-center gap-2 transition-colors"
                >
                  <Send className="w-4 h-4" />
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
