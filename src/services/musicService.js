const { DisTube } = require('distube');
const { SpotifyPlugin } = require('@distube/spotify');
const { ActionRowBuilder, ButtonBuilder, ButtonStyle, EmbedBuilder } = require('discord.js');

const setupMusicService = (client) => {
    const distube = new DisTube(client, {
        plugins: [
            new SpotifyPlugin()
        ]
    });

    distube
        .on('playSong', (queue, song) => {
             const row = new ActionRowBuilder()
                .addComponents(
                    new ButtonBuilder().setCustomId('music_pause').setLabel('Pause/Resume').setStyle(ButtonStyle.Primary),
                    new ButtonBuilder().setCustomId('music_skip').setLabel('Skip').setStyle(ButtonStyle.Secondary),
                    new ButtonBuilder().setCustomId('music_stop').setLabel('Stop').setStyle(ButtonStyle.Danger)
                );

             const embed = new EmbedBuilder()
                .setColor('#2F3136')
                .setTitle('🎶 Now Playing')
                .setDescription(`[${song.name}](${song.url}) - \`${song.formattedDuration}\``)
                .setThumbnail(song.thumbnail)
                .setFooter({ text: `Requested by ${song.user.tag}`, iconURL: song.user.displayAvatarURL() });

             queue.textChannel?.send({ embeds: [embed], components: [row] });
        })
        .on('addSong', (queue, song) => {
             const embed = new EmbedBuilder()
                 .setColor('#2F3136')
                 .setDescription(`✅ Added [${song.name}](${song.url}) - \`${song.formattedDuration}\` to the queue by ${song.user}`);
             queue.textChannel?.send({ embeds: [embed] });
        })
        .on('addList', (queue, playlist) => {
             const embed = new EmbedBuilder()
                 .setColor('#2F3136')
                 .setDescription(`✅ Added \`${playlist.name}\` playlist (${playlist.songs.length} songs) to queue`);
             queue.textChannel?.send({ embeds: [embed] });
        })
        .on('error', (channel, e) => {
            if (channel) channel.send(`❌ An error encountered: ${e.message.slice(0, 1970)}`);
            else console.error(e);
        })
        .on('empty', queue => {
            queue.textChannel?.send('Voice channel is empty! Leaving the channel...');
        })
        .on('searchNoResult', (message, query) => {
            message.channel.send(`❌ No result found for \`${query}\`!`);
        })
        .on('finish', queue => {
            queue.textChannel?.send('Queue finished, leaving the channel!');
        });

    return distube;
};

module.exports = { setupMusicService };
