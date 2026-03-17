const { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('quiz')
        .setDescription('Play a quick trivia game!'),
    async execute(interaction) {
        const question = "Which of the following is not a valid Discord.js Gateway Intent Bit?";
        const options = [
            "GuildMessages",
            "GuildVoiceStates",
            "MessageContent",
            "GuildAudioTracks"
        ];
        const correctAnswer = "GuildAudioTracks";

        const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder().setCustomId('opt_0').setLabel(options[0]).setStyle(ButtonStyle.Primary),
            new ButtonBuilder().setCustomId('opt_1').setLabel(options[1]).setStyle(ButtonStyle.Primary),
            new ButtonBuilder().setCustomId('opt_2').setLabel(options[2]).setStyle(ButtonStyle.Primary),
            new ButtonBuilder().setCustomId('opt_3').setLabel(options[3]).setStyle(ButtonStyle.Primary)
        );

        const embed = new EmbedBuilder()
            .setColor('#FEE75C')
            .setTitle('🧠 Trivia Time!')
            .setDescription(question)
            .setFooter({ text: 'You have 15 seconds to answer!' });

        const message = await interaction.reply({ embeds: [embed], components: [row], fetchReply: true });

        const filter = i => i.user.id === interaction.user.id;
        const collector = message.createMessageComponentCollector({ filter, time: 15000 });

        collector.on('collect', async i => {
            const index = parseInt(i.customId.split('_')[1]);
            const selected = options[index];
            
            if (selected === correctAnswer) {
                await i.update({ content: `✅ Bingo! **${selected}** is the correct answer.`, embeds: [], components: [] });
            } else {
                await i.update({ content: `❌ Nope! The correct answer was **${correctAnswer}**.`, embeds: [], components: [] });
            }
            collector.stop('answered');
        });

        collector.on('end', (collected, reason) => {
            if (reason === 'time') {
                interaction.editReply({ content: `⏰ Time is up! The correct answer was **${correctAnswer}**.`, embeds: [], components: [] });
            }
        });
    },
};
