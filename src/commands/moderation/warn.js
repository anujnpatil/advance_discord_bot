const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const User = require('../../models/User');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('warn')
        .setDescription('Warns a user in the server.')
        .addUserOption(option => option.setName('target').setDescription('The user to warn').setRequired(true))
        .addStringOption(option => option.setName('reason').setDescription('Reason for the warning').setRequired(false))
        .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers),
    async execute(interaction) {
        const target = interaction.options.getUser('target');
        const reason = interaction.options.getString('reason') || 'No reason provided';

        try {
            let userRecord = await User.findOne({ userId: target.id });
            if (!userRecord) {
                userRecord = new User({ userId: target.id });
            }

            userRecord.warnings.push({
                reason: reason,
                moderatorId: interaction.user.id
            });
            await userRecord.save();

            const embed = new EmbedBuilder()
                .setColor('#FF0000')
                .setTitle('⚠️ User Warned')
                .setDescription(`${target} has been warned.`)
                .addFields(
                    { name: 'Reason', value: reason },
                    { name: 'Total Warnings', value: userRecord.warnings.length.toString() }
                )
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
            
            try {
                await target.send(`You have been warned in **${interaction.guild.name}** for: \`${reason}\``);
            } catch (e) {
                // User might have DMs disabled
            }
        } catch (error) {
            console.error("Warning Error:", error);
            await interaction.reply({ content: '❌ There was an error while saving the warning to the database.', ephemeral: true });
        }
    },
};
