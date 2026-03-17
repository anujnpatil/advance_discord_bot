const { SlashCommandBuilder } = require('discord.js');
const aiService = require('../../services/aiService');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('mood')
        .setDescription('AI recommends and plays a song based on your mood!')
        .addStringOption(option => option.setName('feeling').setDescription('How are you feeling?').setRequired(true)),
    async execute(interaction, client) {
        const feeling = interaction.options.getString('feeling');
        const voiceChannel = interaction.member.voice.channel;

        if (!voiceChannel) return interaction.reply({ content: '❌ Join a voice channel first!', ephemeral: true });

        const permissions = voiceChannel.permissionsFor(interaction.client.user);
        if (!permissions.has('Connect') || !permissions.has('Speak')) {
            return interaction.reply({ content: '❌ I need permissions to join and speak in your channel!', ephemeral: true });
        }

        await interaction.deferReply();
        
        try {
            const recommendation = await aiService.getSongRecommendation(feeling, interaction.user.username);
            await interaction.editReply(`🧠 You're feeling **${feeling}**. Let me play something fitting...\n\n🎶 Recommending: **${recommendation}**`);
            
            await client.distube.play(voiceChannel, recommendation, {
                member: interaction.member,
                textChannel: interaction.channel,
                interaction
            });
        } catch (error) {
            console.error("Mood error:", error);
            await interaction.editReply({ content: `❌ I'm having trouble connecting to my AI brain. Try again later!` });
        }
    },
};
