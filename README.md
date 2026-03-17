# Advanced Discord Bot

A fully modular, production-ready Discord bot featuring an advanced music system, AI integrations, moderation, and utility commands.

## Features
- **Advanced Music System**: Play music from YouTube, Spotify, and more using DisTube. Features interactive buttons.
- **AI Integration**: AI DJ, Mood matching, Server Vibe meter, and a ChatGPT-style `/ask` command.
- **Moderation**: Advanced logging and warning system using MongoDB.
- **Interactive UI**: Heavy use of Embeds, Select Menus, and Buttons.

## Setup

1. Clone the repository
2. Install dependencies: `npm install`
3. Rename `.env.example` to `.env` and fill in:
   - `DISCORD_TOKEN` & `CLIENT_ID`: From Discord Developer Portal
   - `MONGO_URI`: MongoDB connection string
   - `OLLAMA_HOST` & `OLLAMA_MODEL`: Target your local Ollama instance (e.g., http://localhost:11434 & llama3)
4. Start the bot: `npm start` (or `node index.js`)

## Running Locally
Ensure you have Node.js v18+ and Python installed (for node-gyp if needed by some voice packages).
Install FFmpeg and make sure it's in your PATH or use the installed `ffmpeg-static`.
