require('dotenv').config();
const { Client, GatewayIntentBits, Collection } = require('discord.js');
const { connectDB } = require('./src/services/dbService');
const { setupMusicService } = require('./src/services/musicService');
const { loadCommands } = require('./src/handlers/commandHandler');
const path = require('path');
const { loadEvents } = require('./src/handlers/eventHandler');

// Add ffmpeg-static to PATH for DisTube/Voice
const ffmpegStatic = require('ffmpeg-static');
if (ffmpegStatic) {
    process.env.PATH += path.delimiter + path.dirname(ffmpegStatic);
}

const { setupTerminalInput } = require('./src/services/terminalService');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildVoiceStates,
    ],
});

client.commands = new Collection();

// Init Database
connectDB();

// Init Music Service
client.distube = setupMusicService(client);

// Load Handlers
loadEvents(client);
loadCommands(client);

// Setup Terminal Input
setupTerminalInput(client);

client.login(process.env.DISCORD_TOKEN);
