const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    userId: { type: String, required: true, unique: true },
    warnings: [
        {
            reason: String,
            moderatorId: String,
            timestamp: { type: Date, default: Date.now }
        }
    ],
    musicHistory: [
        {
            songName: String,
            url: String,
            timestamp: { type: Date, default: Date.now }
        }
    ]
});

module.exports = mongoose.model('User', userSchema);
