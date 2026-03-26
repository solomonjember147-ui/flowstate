# FlowState - Real-Time Collaborative Workspace

A modern real-time collaboration platform that enables teams to work together seamlessly on documents, share ideas through chat, and maintain presence awareness.

## Features

### 🔄 Real-Time Collaboration
- Live document editing with instant synchronization
- Real-time cursor tracking showing where team members are working
- Collaborative chat for team communication
- Presence indicators showing active members

### 👥 Team Management
- Join workspaces with unique IDs
- See active team members in real-time
- User presence tracking with connection status
- Member activity notifications

### 📝 Document Editing
- Collaborative text editor with real-time updates
- Automatic synchronization across all connected users
- Version tracking and change history
- Support for multiple documents per workspace

### 💬 Integrated Chat
- Real-time messaging within workspaces
- Message timestamps and user identification
- Persistent message history during session
- Mention and notification support

### 🎯 Workspace Management
- Create multiple workspaces
- Join existing workspaces with workspace IDs
- Workspace member management
- Activity logging and analytics

## Tech Stack

### Frontend
- **React 18** - UI framework
- **Socket.io Client** - Real-time communication
- **Tailwind CSS** - Styling
- **Zustand** - State management
- **Lucide React** - Icons
- **Vite** - Build tool

### Backend
- **Express.js** - Web server
- **Socket.io** - WebSocket communication
- **Node.js** - Runtime
- **TypeScript** - Type safety

## Project Structure

```
flowstate/
├── client/
│   ├── src/
│   │   ├── App.tsx          # Main app component
│   │   ├── main.tsx         # Entry point
│   │   └── index.css        # Global styles
│   ├── index.html           # HTML template
│   └── vite.config.ts       # Vite configuration
├── server/
│   └── index.ts             # Express + Socket.io server
├── package.json             # Dependencies
└── README.md                # This file
```

## Installation

### Prerequisites
- Node.js 16+
- npm or yarn

### Setup

1. Clone the repository:
```bash
git clone https://github.com/yourusername/flowstate.git
cd flowstate
```

2. Install dependencies:
```bash
npm install
```

3. Start development servers:
```bash
npm run dev
```

The application will be available at `http://localhost:5173` with the server running on `http://localhost:3000`.

## Usage

### Creating a Workspace

1. Start the application
2. You'll be assigned a random user ID
3. The default workspace "ws-default" will be created
4. Share the workspace ID with team members

### Joining a Workspace

1. Enter the workspace ID you received from a team member
2. Click "Join Workspace"
3. You'll see active members and can start collaborating

### Collaborative Editing

1. Type in the document editor
2. Changes are automatically sent to all connected members
3. See real-time updates as team members edit
4. Use chat to discuss changes

### Real-Time Chat

1. Type your message in the chat input
2. Press Enter or click Send
3. Messages appear instantly for all members
4. See timestamps and user identification

## API Endpoints

### REST API

**GET /api/workspaces**
- Get all workspaces
- Returns: Array of workspace objects

**GET /api/workspaces/:id**
- Get specific workspace details
- Returns: Workspace object

**POST /api/workspaces**
- Create new workspace
- Body: `{ name: string, description: string }`
- Returns: Created workspace object

## Socket.io Events

### Client → Server

**join-workspace**
```typescript
socket.emit('join-workspace', workspaceId: string, userId: string)
```

**document-update**
```typescript
socket.emit('document-update', workspaceId: string, documentId: string, content: string)
```

**cursor-move**
```typescript
socket.emit('cursor-move', workspaceId: string, position: { x: number, y: number })
```

**message**
```typescript
socket.emit('message', workspaceId: string, message: string)
```

### Server → Client

**user-joined**
```typescript
socket.on('user-joined', { userId: string, members: string[], timestamp: Date })
```

**user-left**
```typescript
socket.on('user-left', { userId: string, members: string[] })
```

**document-updated**
```typescript
socket.on('document-updated', { documentId: string, content: string, userId: string, timestamp: Date })
```

**cursor-moved**
```typescript
socket.on('cursor-moved', { userId: string, position: { x, y }, socketId: string })
```

**new-message**
```typescript
socket.on('new-message', { userId: string, message: string, timestamp: Date })
```

## Features in Detail

### Real-Time Document Synchronization
The document editor uses WebSocket connections to ensure all changes are instantly propagated to connected users. The server maintains the latest state and broadcasts updates to all workspace members.

### Presence Awareness
Users see a list of active members in the workspace. When a user joins or leaves, all connected clients receive presence updates immediately.

### Collaborative Chat
The integrated chat system allows team members to communicate in real-time without leaving the workspace. Messages include timestamps and user identification.

### Scalability
The architecture supports multiple workspaces and hundreds of concurrent users through efficient Socket.io room management.

## Performance Considerations

- Document updates are debounced to reduce network traffic
- Messages are batched when possible
- Presence updates use efficient delta encoding
- Client-side caching for frequently accessed data

## Security

- User IDs are randomly generated to prevent conflicts
- Workspace IDs should be kept private
- Socket.io connections use secure WebSocket protocols
- Input validation on all server endpoints

## Future Enhancements

- [ ] User authentication and authorization
- [ ] Persistent database storage
- [ ] Document version history and rollback
- [ ] Rich text editing with formatting
- [ ] File sharing and attachments
- [ ] Voice/video conferencing
- [ ] Advanced permissions and roles
- [ ] Offline support with sync
- [ ] Mobile app support
- [ ] Export to PDF/Word

## Deployment

### Building for Production

```bash
npm run build
```

This creates optimized builds for both client and server.

### Environment Variables

Create a `.env` file:
```
PORT=3000
CLIENT_URL=http://localhost:5173
NODE_ENV=production
```

### Running in Production

```bash
npm run start
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

**Built with ❤️ for seamless team collaboration**

## 🚀 Live Demo

**[View Live Application](https://flowstate-production.onrender.com)**

Experience real-time collaboration features live!

## 📦 Quick Start

```bash
pnpm install
pnpm dev
```

## 🌐 Deployment

Deployed on Render.com. See `DEPLOYMENT.md` for details.
