import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    methods: ['GET', 'POST']
  }
});

app.use(express.json());
app.use(express.static(path.join(__dirname, '../dist/client')));

// In-memory workspace storage
const workspaces = new Map();
const userSessions = new Map();

// Socket.io connection handlers
io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);

  socket.on('join-workspace', (workspaceId: string, userId: string) => {
    socket.join(`workspace-${workspaceId}`);
    
    if (!workspaces.has(workspaceId)) {
      workspaces.set(workspaceId, {
        id: workspaceId,
        members: [],
        documents: [],
        createdAt: new Date()
      });
    }

    const workspace = workspaces.get(workspaceId);
    if (!workspace.members.includes(userId)) {
      workspace.members.push(userId);
    }

    userSessions.set(socket.id, { workspaceId, userId });

    io.to(`workspace-${workspaceId}`).emit('user-joined', {
      userId,
      members: workspace.members,
      timestamp: new Date()
    });
  });

  socket.on('document-update', (workspaceId: string, documentId: string, content: string) => {
    io.to(`workspace-${workspaceId}`).emit('document-updated', {
      documentId,
      content,
      userId: userSessions.get(socket.id)?.userId,
      timestamp: new Date()
    });
  });

  socket.on('cursor-move', (workspaceId: string, position: { x: number; y: number }) => {
    socket.to(`workspace-${workspaceId}`).emit('cursor-moved', {
      userId: userSessions.get(socket.id)?.userId,
      position,
      socketId: socket.id
    });
  });

  socket.on('message', (workspaceId: string, message: string) => {
    io.to(`workspace-${workspaceId}`).emit('new-message', {
      userId: userSessions.get(socket.id)?.userId,
      message,
      timestamp: new Date()
    });
  });

  socket.on('disconnect', () => {
    const session = userSessions.get(socket.id);
    if (session) {
      const workspace = workspaces.get(session.workspaceId);
      if (workspace) {
        workspace.members = workspace.members.filter((m: string) => m !== session.userId);
        io.to(`workspace-${session.workspaceId}`).emit('user-left', {
          userId: session.userId,
          members: workspace.members
        });
      }
      userSessions.delete(socket.id);
    }
    console.log(`User disconnected: ${socket.id}`);
  });
});

// REST API endpoints
app.get('/api/workspaces', (req, res) => {
  res.json(Array.from(workspaces.values()));
});

app.get('/api/workspaces/:id', (req, res) => {
  const workspace = workspaces.get(req.params.id);
  if (workspace) {
    res.json(workspace);
  } else {
    res.status(404).json({ error: 'Workspace not found' });
  }
});

app.post('/api/workspaces', (req, res) => {
  const { name, description } = req.body;
  const id = `ws-${Date.now()}`;
  const workspace = {
    id,
    name,
    description,
    members: [],
    documents: [],
    createdAt: new Date()
  };
  workspaces.set(id, workspace);
  res.json(workspace);
});

// Serve React app for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../dist/client/index.html'));
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`FlowState server running on port ${PORT}`);
});
