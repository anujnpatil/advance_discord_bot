const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('queue')
        .setDescription('Displays the current music queue.'),
    async execute(interaction, client) {
        const queue = client.distube.getQueue(interaction);

        if (!queue || !queue.songs.length) {
            return interaction.reply({ content: '❌ There is nothing playing right now!', ephemeral: true });
        }

        const q = queue.songs
            .map((song, i) => `${i === 0 ? 'Playing:' : `${i}.`} ${song.name} - \`${song.formattedDuration}\``)
            .slice(0, 10)
            .join('\n');

        const embed = new EmbedBuilder()
            .setColor('#2F3136')
            .setTitle(`Server Queue - ${interaction.guild.name}`)
            .setDescription(`\n${q}\n\n${queue.songs.length > 10 ? `**+${queue.songs.length - 10} more songs**` : ''}`)
            .setFooter({ text: `Total duration: ${queue.formattedDuration}` });

        await interaction.reply({ embeds: [embed] });
    },
};
