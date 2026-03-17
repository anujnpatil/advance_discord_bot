const { SlashCommandBuilder } = require('discord.js');
const aiService = require('../../services/aiService');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('aidj')
        .setDescription('The AI DJ takes over and recommends a random trending song!'),
    async execute(interaction, client) {
        const voiceChannel = interaction.member.voice.channel;
        if (!voiceChannel) return interaction.reply({ content: '❌ Join a voice channel first!', ephemeral: true });

        const permissions = voiceChannel.permissionsFor(interaction.client.user);
        if (!permissions.has('Connect') || !permissions.has('Speak')) {
            return interaction.reply({ content: '❌ I need permissions to join and speak in your channel!', ephemeral: true });
        }

        await interaction.deferReply();
        
        try {
            const prompt = `Act as an energetic club DJ. Recommend ONE popular song to get the crowd going. Output format exactly: "DJ Intro phrase! Recommending: [Song Name by Artist]"`;
            const djSpeak = await aiService.generateResponse(prompt, "You are a hype AI DJ.");
            
            const match = djSpeak.match(/Recommending:\s*(.*)/i);
            const songToPlay = match ? match[1].replace(/\[|\]/g, '') : "Darude Sandstorm";

            await interaction.editReply(`🎧 **AI DJ is on the deck!**\n\n_${djSpeak}_`);
            
            await client.distube.play(voiceChannel, songToPlay, {
                member: interaction.member,
                textChannel: interaction.channel,
                interaction
            });
        } catch (error) {
            console.error("AI DJ error:", error);
            await interaction.editReply({ content: `❌ AI DJ is currently on a break!` });
        }
    },
};
