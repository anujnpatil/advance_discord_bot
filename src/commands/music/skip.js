const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('skip')
        .setDescription('Skip the currently playing song.'),
    async execute(interaction, client) {
        const queue = client.distube.getQueue(interaction);

        if (!queue) {
            return interaction.reply({ content: '❌ There is nothing playing right now!', ephemeral: true });
        }

        try {
            if (queue.songs.length <= 1 && !queue.autoplay) {
                await queue.stop();
                const embed = new EmbedBuilder()
                    .setColor('#FEE75C')
                    .setDescription('🛑 **Skipped:** No more songs in queue. Stopped playback.');
                return interaction.reply({ embeds: [embed] });
            }

            const song = await queue.skip();
            const embed = new EmbedBuilder()
                .setColor('#5865F2')
                .setDescription(`⏭️ **Skipped!** Now playing: **${song.name}**`);
            
            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            await interaction.reply({ content: '❌ Failed to skip. Is there only one song left?', ephemeral: true });
        }
    },
};
