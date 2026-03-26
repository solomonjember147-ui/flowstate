# FlowState - Deployment Guide

## Quick Start Deployment

### Option 1: Deploy to Render.com (Recommended)

1. **Clone Repository**
   ```bash
   git clone https://github.com/solomonjember147-ui/flowstate.git
   cd flowstate
   ```

2. **Create Render.com Account**
   - Go to https://render.com
   - Sign up with GitHub

3. **Create New Web Service**
   - Click "New +" → "Web Service"
   - Select your `flowstate` repository
   - Choose "Node" as runtime
   - Set plan to "Free"

4. **Configure Build & Start Commands**
   - Build Command: `npm run build`
   - Start Command: `npm start`

5. **Set Environment Variables**
   ```
   NODE_ENV=production
   PORT=3000
   CORS_ORIGIN=https://your-frontend-url.com
   ```

6. **Deploy**
   - Click "Create Web Service"
   - Wait for build to complete
   - Your live URL: `https://flowstate-xxxxx.onrender.com`

### Option 2: Deploy to Railway.app

1. **Create Railway Account**
   - Go to https://railway.app
   - Sign up with GitHub

2. **Create New Project**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose `flowstate` repository

3. **Set Environment Variables**
   - Go to Variables tab
   - Add NODE_ENV=production
   - Add PORT=3000

4. **Deploy**
   - Railway auto-deploys on push
   - Your live URL will be provided

### Option 3: Deploy with Docker

1. **Build Docker Image**
   ```bash
   docker build -t flowstate:latest .
   ```

2. **Run Container**
   ```bash
   docker run -p 3000:3000 \
     -e NODE_ENV="production" \
     flowstate:latest
   ```

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `NODE_ENV` | Environment | `production` |
| `PORT` | Server port | `3000` |
| `CORS_ORIGIN` | Frontend URL for CORS | `https://example.com` |

## Features

- ✅ Real-time document editing
- ✅ Live chat functionality
- ✅ Presence awareness
- ✅ Collaborative workspace
- ✅ WebSocket support
- ✅ Responsive design

## Tech Stack

- **Frontend**: React 19, Tailwind CSS, Vite
- **Backend**: Express 4, Socket.io
- **Real-time**: WebSocket with Socket.io
- **Build**: TypeScript, Vite

## Package Dependencies

Key packages:
- react & react-dom
- express
- socket.io & socket.io-client
- typescript
- tailwindcss
- framer-motion
- lucide-react

## Deployment Checklist

- [ ] Create account on hosting platform
- [ ] Connect GitHub repository
- [ ] Set environment variables
- [ ] Configure build command: `npm run build`
- [ ] Configure start command: `npm start`
- [ ] Deploy
- [ ] Test WebSocket connection
- [ ] Verify real-time features work
- [ ] Update README with live URL

## Testing Live Deployment

1. Open live URL in browser
2. Create a document
3. Open same URL in another tab
4. Edit in one tab, see updates in other
5. Test chat functionality
6. Verify presence indicators

## Performance Tips

- WebSocket connections are persistent
- Use free tier for development/testing
- Monitor connection logs
- Optimize frontend bundle size

## Support

For issues:
1. Check GitHub Issues: https://github.com/solomonjember147-ui/flowstate/issues
2. Review deployment logs
3. Verify environment variables

---

**Live URL**: (Will be provided after deployment)
**Repository**: https://github.com/solomonjember147-ui/flowstate
