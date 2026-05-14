const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const playdl = require('play-dl');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('play')
        .setDescription('Play a song from YouTube, Spotify, or SoundCloud.')
        .addStringOption(option => 
            option.setName('query')
                .setDescription('The song name or URL')
                .setRequired(true)),
    async execute(interaction, client) {
        let query = interaction.options.getString('query');
        const voiceChannel = interaction.member.voice.channel;

        if (!voiceChannel) {
            return interaction.reply({ 
                content: '❌ You need to be in a voice channel to play music!', 
                ephemeral: true 
            });
        }

        const permissions = voiceChannel.permissionsFor(interaction.client.user);
        if (!permissions.has('Connect') || !permissions.has('Speak')) {
            return interaction.reply({ 
                content: '❌ I need permissions to join and speak in your voice channel!', 
                ephemeral: true 
            });
        }

        await interaction.deferReply();

        try {
            // ROBUST SEARCH: Use play-dl to get a high-quality YouTube URL first
            // This avoids DisTube's internal search which relies on broken libraries
            if (!query.startsWith('http')) {
                console.log(`[PlayCommand] Searching for: ${query}`);
                const searchResults = await playdl.search(query, { limit: 1 });
                if (searchResults.length === 0) {
                    return interaction.editReply({ content: `❌ No results found for: \`${query}\`` });
                }
                query = searchResults[0].url;
                console.log(`[PlayCommand] Found URL: ${query}`);
            }

            const embed = new EmbedBuilder()
                .setColor('#5865F2')
                .setDescription(`🔍 **Searching for:** \`${interaction.options.getString('query')}\`\n🎶 Hang tight, queueing it up...`);

            await interaction.editReply({ embeds: [embed] });

            // Pass the validated YouTube URL to DisTube
            await client.distube.play(voiceChannel, query, {
                member: interaction.member,
                textChannel: interaction.channel,
                interaction
            });

        } catch (error) {
            console.error("[PlayCommand] Error:", error);
            const errorEmbed = new EmbedBuilder()
                .setColor('#ED4245')
                .setTitle('❌ Playback Issue')
                .setDescription(`Could not play your request. Error: \`${error.message}\``);
            
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ embeds: [errorEmbed] });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
