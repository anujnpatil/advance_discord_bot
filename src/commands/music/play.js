const { SlashCommandBuilder } = require('discord.js');
const aiService = require('../../services/aiService');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('play')
        .setDescription('Play a song from YouTube or Spotify.')
        .addStringOption(option => option.setName('query').setDescription('The song name or URL').setRequired(true)),
    async execute(interaction, client) {
        let query = interaction.options.getString('query');
        const voiceChannel = interaction.member.voice.channel;

        if (!voiceChannel) {
            return interaction.reply({ content: '❌ You need to be in a voice channel to play music!', ephemeral: true });
        }

        const permissions = voiceChannel.permissionsFor(interaction.client.user);
        if (!permissions.has('Connect') || !permissions.has('Speak')) {
            return interaction.reply({ content: '❌ I need permissions to join and speak in your channel!', ephemeral: true });
        }

        await interaction.deferReply();
        
        // Smart Search Optimization
        const originalQuery = query;
        if (!query.startsWith('http')) {
            query = await aiService.optimizeSearch(query);
        }

        try {
            await client.distube.play(voiceChannel, query, {
                member: interaction.member,
                textChannel: interaction.channel,
                interaction
            });

            const isOptimized = originalQuery.toLowerCase() !== query.toLowerCase();
            await interaction.editReply({ 
                content: isOptimized 
                    ? `🔍 **Smart Search:** Fixed "${originalQuery}" ➔ **${query}**\n🎶 Attempting to play now...` 
                    : `🔍 Searching and attempting to play **${query}**...` 
            });
        } catch (error) {
            console.error("Play error:", error);
            await interaction.editReply({ content: `❌ Error playing the track. Please try again.` });
        }
    },
};
