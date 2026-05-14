const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('pause')
        .setDescription('Pause the current music playback.'),
    async execute(interaction, client) {
        const queue = client.distube.getQueue(interaction);

        if (!queue) {
            return interaction.reply({ content: '❌ There is nothing playing right now!', ephemeral: true });
        }

        if (queue.paused) {
            return interaction.reply({ content: '⚠️ Music is already paused!', ephemeral: true });
        }

        try {
            queue.pause();
            const embed = new EmbedBuilder()
                .setColor('#FEE75C')
                .setDescription('⏸️ **Paused:** Use `/resume` to continue the vibes.');
            
            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            await interaction.reply({ content: '❌ Failed to pause playback.', ephemeral: true });
        }
    },
};
