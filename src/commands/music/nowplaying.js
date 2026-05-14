const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('nowplaying')
        .setDescription('Show details of the currently playing song.'),
    async execute(interaction, client) {
        const queue = client.distube.getQueue(interaction);

        if (!queue || !queue.songs.length) {
            return interaction.reply({ content: '❌ There is nothing playing right now!', ephemeral: true });
        }

        const song = queue.songs[0];
        const status = (queue) =>
            `Volume: \`${queue.volume}%\` | Loop: \`${
                queue.repeatMode ? (queue.repeatMode === 2 ? 'All Queue' : 'This Song') : 'Off'
            }\` | Autoplay: \`${queue.autoplay ? 'On' : 'Off'}\``;

        const embed = new EmbedBuilder()
            .setColor('#5865F2')
            .setTitle('📻 Now Playing')
            .setURL(song.url)
            .setDescription(`**${song.name}**`)
            .setThumbnail(song.thumbnail)
            .addFields(
                { name: 'Duration', value: `\`${queue.formattedCurrentTime}\` / \`${song.formattedDuration}\``, inline: true },
                { name: 'Requested by', value: song.user.toString(), inline: true },
                { name: 'Music Status', value: status(queue) }
            )
            .setTimestamp()
            .setFooter({ text: `Via ${song.source.toUpperCase()}` });

        await interaction.reply({ embeds: [embed] });
    },
};
