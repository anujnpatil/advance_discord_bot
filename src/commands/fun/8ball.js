const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('8ball')
        .setDescription('Ask the magic 8-ball a question!')
        .addStringOption(option => option.setName('question').setDescription('Your question').setRequired(true)),
    async execute(interaction) {
        const question = interaction.options.getString('question');
        const responses = [
            "It is certain.", "Without a doubt.", "Yes - definitely.",
            "Reply hazy, try again.", "Ask again later.", "Better not tell you now.",
            "Don't count on it.", "My reply is no.", "Very doubtful."
        ];
        
        const answer = responses[Math.floor(Math.random() * responses.length)];
        
        const embed = new EmbedBuilder()
            .setColor('#000000')
            .setTitle('🎱 Magic 8-Ball')
            .addFields(
                { name: 'Question', value: question },
                { name: 'Answer', value: answer }
            );

        await interaction.reply({ embeds: [embed] });
    },
};
