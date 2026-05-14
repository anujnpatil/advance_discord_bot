const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('volume')
        .setDescription('Adjust the music volume.')
        .addIntegerOption(option =>
            option.setName('amount')
                .setDescription('Volume percentage (1-100)')
                .setRequired(true)
                .setMinValue(1)
                .setMaxValue(100)),
    async execute(interaction, client) {
        const queue = client.distube.getQueue(interaction);
        if (!queue) return interaction.reply({ content: '❌ There is nothing playing!', ephemeral: true });

        const volume = interaction.options.getInteger('amount');
        queue.setVolume(volume);

        const embed = new EmbedBuilder()
            .setColor('#5865F2')
            .setDescription(`🔊 **Volume Set:** Current volume is now **${volume}%**`);

        await interaction.reply({ embeds: [embed] });
    },
};
