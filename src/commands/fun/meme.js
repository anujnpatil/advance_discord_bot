const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('meme')
        .setDescription('Fetches a random meme from Reddit.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const res = await fetch('https://meme-api.com/gimme');
            const data = await res.json();
            
            const embed = new EmbedBuilder()
                .setColor('#FF4500')
                .setTitle(data.title)
                .setURL(data.postLink)
                .setImage(data.url)
                .setFooter({ text: `👍 ${data.ups} | r/${data.subreddit}` });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error("Meme error:", error);
            await interaction.editReply({ content: '❌ Failed to fetch a meme. Try again later!' });
        }
    },
};
