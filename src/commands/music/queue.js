const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('queue')
        .setDescription('View the current server music queue.'),
    async execute(interaction, client) {
        const queue = client.distube.getQueue(interaction);

        if (!queue || !queue.songs.length) {
            return interaction.reply({ content: '❌ The queue is empty!', ephemeral: true });
        }

        const q = queue.songs
            .map((song, i) => `${i === 0 ? '▶️ **Now Playing**' : `**${i}.**`} [${song.name}](${song.url}) - \`${song.formattedDuration}\``)
            .slice(0, 10)
            .join('\n');

        const embed = new EmbedBuilder()
            .setColor('#5865F2')
            .setTitle(`🎶 Server Queue - ${interaction.guild.name}`)
            .setDescription(`\n${q}\n\n${queue.songs.length > 10 ? `*...and ${queue.songs.length - 10} more songs*` : ''}`)
            .addFields(
                { name: 'Songs in Queue', value: `\`${queue.songs.length}\``, inline: true },
                { name: 'Total Duration', value: `\`${queue.formattedDuration}\``, inline: true }
            )
            .setFooter({ text: `Requested by ${interaction.user.tag}`, iconURL: interaction.user.displayAvatarURL() })
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    },
};
