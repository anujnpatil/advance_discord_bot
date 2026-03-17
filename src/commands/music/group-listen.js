const { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('group-listen')
        .setDescription('Starts a voting session for the next song to play.')
        .addStringOption(option => option.setName('song1').setDescription('First song option').setRequired(true))
        .addStringOption(option => option.setName('song2').setDescription('Second song option').setRequired(true)),
    async execute(interaction, client) {
        const option1 = interaction.options.getString('song1');
        const option2 = interaction.options.getString('song2');
        const voiceChannel = interaction.member.voice.channel;

        if (!voiceChannel) return interaction.reply({ content: '❌ You need to be in a voice channel!', ephemeral: true });

        const permissions = voiceChannel.permissionsFor(interaction.client.user);
        if (!permissions.has('Connect') || !permissions.has('Speak')) {
            return interaction.reply({ content: '❌ I need permissions to join and speak in your channel!', ephemeral: true });
        }

        const embed = new EmbedBuilder()
            .setColor('#E67E22')
            .setTitle('🗳️ Group Listen Vote!')
            .setDescription(`Vote for the next song to play!\n\n1️⃣ **${option1}**\n2️⃣ **${option2}**`)
            .setFooter({ text: 'Voting ends in 20 seconds.' });

        const row = new ActionRowBuilder().addComponents(
             new ButtonBuilder().setCustomId('vote_opt_1').setLabel('1️⃣').setStyle(ButtonStyle.Primary),
             new ButtonBuilder().setCustomId('vote_opt_2').setLabel('2️⃣').setStyle(ButtonStyle.Primary)
        );

        const message = await interaction.reply({ embeds: [embed], components: [row], fetchReply: true });

        let votes = { opt1: 0, opt2: 0 };
        const votedUsers = new Set();

        const collector = message.createMessageComponentCollector({ time: 20000 });

        collector.on('collect', async i => {
            if (votedUsers.has(i.user.id)) {
                return i.reply({ content: 'You have already voted!', ephemeral: true });
            }
            votedUsers.add(i.user.id);
            if (i.customId === 'vote_opt_1') votes.opt1++;
            if (i.customId === 'vote_opt_2') votes.opt2++;
            await i.reply({ content: 'Vote counted!', ephemeral: true });
        });

        collector.on('end', async () => {
            const winner = votes.opt1 >= votes.opt2 ? option1 : option2;
            
            const resultEmbed = new EmbedBuilder()
                .setColor('#2ECC71')
                .setTitle('🗳️ Voting Ended!')
                .setDescription(`The winner is **${winner}**! (${Math.max(votes.opt1, votes.opt2)} votes)\n\nQueuing now...`);

            await interaction.editReply({ embeds: [resultEmbed], components: [] });

            try {
                await client.distube.play(voiceChannel, winner, {
                    member: interaction.member,
                    textChannel: interaction.channel,
                    interaction
                });
            } catch (err) {
                console.error(err);
                interaction.channel.send("❌ Error playing the winning song.");
            }
        });
    },
};
