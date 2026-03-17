const { EmbedBuilder } = require('discord.js');

module.exports = {
    name: 'interactionCreate',
    async execute(interaction, client) {
        if (interaction.isChatInputCommand()) {
            const command = client.commands.get(interaction.commandName);
            if (!command) return;

            try {
                await command.execute(interaction, client);
            } catch (error) {
                console.error(error);
                if (interaction.replied || interaction.deferred) {
                    await interaction.followUp({ content: 'There was an error executing this command!', ephemeral: true });
                } else {
                    await interaction.reply({ content: 'There was an error executing this command!', ephemeral: true });
                }
            }
        } else if (interaction.isStringSelectMenu()) {
            if (interaction.customId === 'help_menu') {
                const category = interaction.values[0];
                let embed = new EmbedBuilder().setColor('#5865F2');
                
                if (category === 'music') {
                    embed.setTitle('🎵 Music Commands')
                         .setDescription('`/play <song>` - Play a song\n`/controls` - Shows advanced controller\n`/queue` - View queue\n`/mood <feeling>` - AI DJ matching your mood\n`/aidj` - Let the AI DJ pick a song for the vibe\n`/vibemeter` - Analyzes chat vibe to pick a song\n`/group-listen` - Start a vote for the next track');
                } else if (category === 'mod') {
                    embed.setTitle('🛡️ Moderation Commands')
                         .setDescription('`/warn <user> <reason>` - Warn a user (saved to DB)\n`/punish <action> <user>` - Ban/Kick/Timeout');
                } else if (category === 'util') {
                    embed.setTitle('⚙️ Utility Commands')
                         .setDescription('`/help` - Show this menu\n`/ping` - Check latency\n`/serverinfo` - Server details\n`/userinfo` - User details');
                } else if (category === 'fun') {
                    embed.setTitle('🎉 Fun Commands')
                         .setDescription('`/meme` - Random meme\n`/quiz` - Interactive trivia quiz');
                } else if (category === 'ai') {
                    embed.setTitle('🤖 AI Commands')
                         .setDescription('`/ask <prompt>` - Talk to the ChatGPT engine');
                }
                
                await interaction.update({ embeds: [embed] });
            }
        } else if (interaction.isButton()) {
            const musicActions = ['music_pause', 'music_skip', 'music_stop'];
            if (musicActions.includes(interaction.customId)) {
                if (!client.distube) return;
                const queue = client.distube.getQueue(interaction);
                if (!queue) return interaction.reply({ content: "❌ There is nothing in the queue right now!", ephemeral: true });

                if (interaction.customId === 'music_pause') {
                    if (queue.paused) { queue.resume(); interaction.reply({ content: "▶️ Resumed the song!" }); }
                    else { queue.pause(); interaction.reply({ content: "⏸️ Paused the song!" }); }
                } else if (interaction.customId === 'music_skip') {
                    if (queue.songs.length <= 1 && !queue.autoplay) {
                        return interaction.reply({ content: "❌ No more songs to skip to!", ephemeral: true });
                    }
                    queue.skip();
                    interaction.reply({ content: "⏭️ Skipped the song!" });
                } else if (interaction.customId === 'music_stop') {
                    queue.stop();
                    interaction.reply({ content: "⏹️ Stopped music and cleared the queue!" });
                }
            }
        }
    },
};
