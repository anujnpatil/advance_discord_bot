const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('resume')
        .setDescription('Resume the paused music playback.'),
    async execute(interaction, client) {
        const queue = client.distube.getQueue(interaction);

        if (!queue) {
            return interaction.reply({ content: '❌ There is nothing playing right now!', ephemeral: true });
        }

        if (!queue.paused) {
            return interaction.reply({ content: '⚠️ Music is already playing!', ephemeral: true });
        }

        try {
            queue.resume();
            const embed = new EmbedBuilder()
                .setColor('#2ECC71')
                .setDescription('▶️ **Resumed:** Let the vibes continue!');
            
            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            await interaction.reply({ content: '❌ Failed to resume playback.', ephemeral: true });
        }
    },
};
