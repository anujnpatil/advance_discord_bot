const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('stop')
        .setDescription('Stop the music and leave the voice channel.'),
    async execute(interaction, client) {
        const queue = client.distube.getQueue(interaction);

        if (!queue) {
            return interaction.reply({ content: '❌ There is nothing playing right now!', ephemeral: true });
        }

        try {
            await queue.stop();
            const embed = new EmbedBuilder()
                .setColor('#ED4245')
                .setDescription('🛑 **Stopped:** Music playback cleared and I\'ve left the channel.');
            
            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            await interaction.reply({ content: '❌ Failed to stop playback.', ephemeral: true });
        }
    },
};
