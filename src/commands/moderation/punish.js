const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('punish')
        .setDescription('Ban, kick, or timeout a user.')
        .addStringOption(option => 
            option.setName('action')
                .setDescription('Action to take')
                .setRequired(true)
                .addChoices(
                    { name: 'Ban', value: 'ban' },
                    { name: 'Kick', value: 'kick' },
                    { name: 'Timeout (1 Hour)', value: 'timeout' }
                )
        )
        .addUserOption(option => option.setName('target').setDescription('The user to punish').setRequired(true))
        .addStringOption(option => option.setName('reason').setDescription('Reason for punishment').setRequired(false))
        .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),
    async execute(interaction) {
        const action = interaction.options.getString('action');
        const targetUser = interaction.options.getUser('target');
        const reason = interaction.options.getString('reason') || 'No reason provided';
        const member = interaction.guild ? interaction.guild.members.cache.get(targetUser.id) : null;

        if (!member) return interaction.reply({ content: '❌ User is not in this server.', ephemeral: true });
        if (!member.manageable) return interaction.reply({ content: '❌ I do not have permission to punish this user.', ephemeral: true });

        try {
            if (action === 'ban') {
                await member.ban({ reason });
                await interaction.reply(`🔨 **${targetUser.tag}** has been banned. Reason: ${reason}`);
            } else if (action === 'kick') {
                await member.kick(reason);
                await interaction.reply(`👢 **${targetUser.tag}** has been kicked. Reason: ${reason}`);
            } else if (action === 'timeout') {
                await member.timeout(60 * 60 * 1000, reason); // 1 hour
                await interaction.reply(`⏳ **${targetUser.tag}** has been timed out for 1 hour. Reason: ${reason}`);
            }
        } catch (error) {
            console.error(error);
            interaction.reply({ content: '❌ There was an error trying to punish this user.', ephemeral: true });
        }
    },
};
