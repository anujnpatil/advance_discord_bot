const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('loop')
        .setDescription('Change the loop mode.')
        .addIntegerOption(option =>
            option.setName('mode')
                .setDescription('Loop mode (0 = Off, 1 = Song, 2 = Queue)')
                .setRequired(true)
                .addChoices(
                    { name: 'Off', value: 0 },
                    { name: 'Repeat Song', value: 1 },
                    { name: 'Repeat Queue', value: 2 }
                )),
    async execute(interaction, client) {
        const queue = client.distube.getQueue(interaction);
        if (!queue) return interaction.reply({ content: '❌ There is nothing playing!', ephemeral: true });

        const mode = interaction.options.getInteger('mode');
        const modeName = mode === 0 ? 'Off' : mode === 1 ? 'Repeat Song' : 'Repeat Queue';
        
        queue.setRepeatMode(mode);

        const embed = new EmbedBuilder()
            .setColor('#5865F2')
            .setDescription(`🔁 **Loop Mode:** Set to **${modeName}**`);

        await interaction.reply({ embeds: [embed] });
    },
};
