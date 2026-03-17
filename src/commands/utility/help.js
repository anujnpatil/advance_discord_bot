const { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, StringSelectMenuBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('help')
        .setDescription('Shows all available commands with an interactive menu.'),
    async execute(interaction, client) {
        const embed = new EmbedBuilder()
            .setColor('#5865F2')
            .setTitle('🤖 Bot Help Menu')
            .setDescription('Select a category from the dropdown below to see commands!')
            .setThumbnail(client.user.displayAvatarURL());

        const row = new ActionRowBuilder().addComponents(
            new StringSelectMenuBuilder()
                .setCustomId('help_menu')
                .setPlaceholder('Select a category...')
                .addOptions([
                    { label: '🎵 Music', description: 'Advanced Music System commands', value: 'music' },
                    { label: '🛡️ Moderation', description: 'Server moderation commands', value: 'mod' },
                    { label: '⚙️ Utility', description: 'General server utilities', value: 'util' },
                    { label: '🎉 Fun', description: 'Fun & Interactive minigames', value: 'fun' },
                    { label: '🤖 AI', description: 'AI-powered smart features', value: 'ai' }
                ])
        );

        await interaction.reply({ embeds: [embed], components: [row] });
    },
};
