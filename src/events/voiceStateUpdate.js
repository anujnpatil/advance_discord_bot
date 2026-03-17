module.exports = {
    name: 'voiceStateUpdate',
    async execute(oldState, newState, client) {
        if (!client.distube) return;

        const queue = client.distube.getQueue(oldState.guild.id);
        if (!queue) return;

        if (oldState.channelId === queue.voiceChannel.id && newState.channelId !== oldState.channelId) {
            const members = oldState.channel.members.filter(m => !m.user.bot);
            
            if (members.size === 0) {
                if (!queue.paused) {
                    queue.pause();
                    queue.textChannel?.send('⏸️ Everyone left the voice channel! Pausing the music.');
                }
            }
        }

        if (newState.channelId === queue.voiceChannel.id && newState.channelId !== oldState.channelId) {
            const members = newState.channel.members.filter(m => !m.user.bot);
            if (members.size > 0 && queue.paused) {
                queue.resume();
                queue.textChannel?.send('▶️ Someone joined! Resuming the music.');
            }
        }
    },
};
