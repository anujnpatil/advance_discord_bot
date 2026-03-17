const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const aiService = require('../../services/aiService');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ask')
        .setDescription('Ask the AI assistant anything!')
        .addStringOption(option => option.setName('prompt').setDescription('Your prompt').setRequired(true)),
    async execute(interaction) {
        await interaction.deferReply();
        const prompt = interaction.options.getString('prompt');
        
        const response = await aiService.generateResponse(prompt);
        
        const embed = new EmbedBuilder()
            .setColor('#5865F2')
            .setTitle(`💬 Q: ${prompt.length > 50 ? prompt.substring(0, 50) + '...' : prompt}`)
            .setDescription(response)
            .setFooter({ text: 'Powered by OpenAI' });
            
        await interaction.editReply({ embeds: [embed] });
    },
};
