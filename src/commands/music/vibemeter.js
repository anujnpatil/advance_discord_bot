const { SlashCommandBuilder } = require('discord.js');
const aiService = require('../../services/aiService');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('vibemeter')
        .setDescription('Analyzes the chat to play a song matching the server vibe.'),
    async execute(interaction, client) {
        const voiceChannel = interaction.member.voice.channel;
        if (!voiceChannel) return interaction.reply({ content: '❌ Join a voice channel first!', ephemeral: true });

        const permissions = voiceChannel.permissionsFor(interaction.client.user);
        if (!permissions.has('Connect') || !permissions.has('Speak')) {
            return interaction.reply({ content: '❌ I need permissions to join and speak in your channel!', ephemeral: true });
        }

        await interaction.deferReply();
        
        try {
            const messages = await interaction.channel.messages.fetch({ limit: 20 });
            const messageContents = messages.map(m => m.content).filter(c => c.length > 0);

            if (messageContents.length < 5) {
                return interaction.editReply("❌ Not enough messages to analyze the vibe! Chat more!");
            }

            const analysis = await aiService.analyzeVibe(messageContents);
            
            const lines = analysis.split('\n');
            const songToPlay = lines[lines.length - 1]; // Often the last line

            await interaction.editReply(`📊 **Vibe Meter Analysis:**\n${analysis}\n\n🎵 Queuing it up...`);
            
            await client.distube.play(voiceChannel, songToPlay, {
                member: interaction.member,
                textChannel: interaction.channel,
                interaction
            });
        } catch (error) {
            console.error("Vibemeter error:", error);
            await interaction.editReply({ content: `❌ Vibe meter is broken right now!` });
        }
    },
};
