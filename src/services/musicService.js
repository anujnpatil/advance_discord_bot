const { DisTube } = require('distube');
const { SpotifyPlugin } = require('@distube/spotify');
const { EmbedBuilder } = require('discord.js');
const { PlayDlPlugin } = require('./PlayDlPlugin');

const setupMusicService = (client) => {
    const distube = new DisTube(client, {
        plugins: [
            // Sequence matters: PlayDlPlugin first to override default youtube handling
            new PlayDlPlugin(),
            new SpotifyPlugin()
        ],
        emitNewSongOnly: true,
        ffmpeg: {
            path: require('ffmpeg-static')
        }
    });

    const colors = {
        primary: '#5865F2',
        success: '#2ECC71',
        error: '#ED4245',
        warning: '#FEE75C'
    };

    distube
        .on('playSong', (queue, song) => {
             const embed = new EmbedBuilder()
                .setColor(colors.primary)
                .setTitle('🎶 Now Playing')
                .setURL(song.url)
                .setDescription(`**${song.name}**`)
                .addFields(
                    { name: 'Duration', value: song.formattedDuration, inline: true },
                    { name: 'Requested by', value: song.user.toString(), inline: true }
                )
                .setThumbnail(song.thumbnail)
                .setTimestamp()
                .setFooter({ text: `Via ${song.source.toUpperCase()}` });

             queue.textChannel?.send({ embeds: [embed] });
        })
        .on('addSong', (queue, song) => {
             const embed = new EmbedBuilder()
                 .setColor(colors.success)
                 .setDescription(`✅ **Enqueued:** [${song.name}](${song.url}) - \`${song.formattedDuration}\``);
             queue.textChannel?.send({ embeds: [embed] });
        })
        .on('addList', (queue, playlist) => {
             const embed = new EmbedBuilder()
                 .setColor(colors.success)
                 .setDescription(`✅ **Playlist Enqueued:** \`${playlist.name}\` (${playlist.songs.length} songs)`);
             queue.textChannel?.send({ embeds: [embed] });
        })
        .on('error', (error, queue) => {
            console.error("--- Music Error ---");
            console.error(error);
            console.error("-------------------");
            
            const errorMessage = error.message || error.toString() || 'Unknown Playback Error';
            
            const embed = new EmbedBuilder()
                .setColor(colors.error)
                .setTitle('❌ Playback Error')
                .setDescription(`\`\`\`${errorMessage.slice(0, 1900)}\`\`\``);
            
            if (queue?.textChannel) {
                queue.textChannel.send({ embeds: [embed] }).catch(() => {});
            }
        })
        .on('empty', queue => {
            queue.textChannel?.send('Voice channel is empty! I\'m leaving.');
        })
        .on('finish', queue => {
            queue.textChannel?.send('Queue finished!');
        });

    return distube;
};

module.exports = { setupMusicService };
