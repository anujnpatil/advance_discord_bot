const mongoose = require('mongoose');

const guildSchema = new mongoose.Schema({
    guildId: { type: String, required: true, unique: true },
    commandPrefix: { type: String, default: '/' },
    musicStats: {
        totalSongsPlayed: { type: Number, default: 0 },
        topSongs: [
            {
                songName: String,
                playCount: { type: Number, default: 0 }
            }
        ]
    }
});

module.exports = mongoose.model('Guild', guildSchema);
