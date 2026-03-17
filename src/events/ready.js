module.exports = {
    name: 'clientReady',
    once: true,
    execute(client) {
        console.log(`✅ [READY] Logged in as ${client.user.tag}`);
        client.user.setActivity('🎵 AI Music & Moderation', { type: 2 }); // Listening
    },
};
