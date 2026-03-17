const { SlashCommandBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('controls')
        .setDescription('Spawns a music controller panel.'),
    async execute(interaction, client) {
        const queue = client.distube.getQueue(interaction);
        if (!queue || !queue.songs.length) return interaction.reply({ content: '❌ There is nothing playing right now!', ephemeral: true });

        const row = new ActionRowBuilder().addComponents(
             new ButtonBuilder().setCustomId('music_pause').setLabel('Pause/Resume').setStyle(ButtonStyle.Primary),
             new ButtonBuilder().setCustomId('music_skip').setLabel('Skip').setStyle(ButtonStyle.Secondary),
             new ButtonBuilder().setCustomId('music_stop').setLabel('Stop').setStyle(ButtonStyle.Danger)
        );

        const embed = new EmbedBuilder()
            .setColor('#5865F2')
            .setTitle('🎛️ Music Controller')
            .setDescription(`Use the buttons below to control the playback of **${queue.songs[0].name}**.`);

        await interaction.reply({ embeds: [embed], components: [row] });
    },
};
