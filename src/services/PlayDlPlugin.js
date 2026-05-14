const { ExtractorPlugin, Song, Playlist } = require('distube');
const playdl = require('play-dl');

class PlayDlPlugin extends ExtractorPlugin {
    constructor() {
        super();
        this.source = 'youtube'; // Explicitly set source
    }

    // Capture YouTube URLs
    async validate(url) {
        if (typeof url !== 'string' || url.length === 0) return false;
        return /^(https?:\/\/)?(www\.)?(m\.)?(youtube\.com|youtu\.?be)\/.+$/i.test(url);
    }

    async resolve(url, options) {
        try {
            const type = await playdl.validate(url);
            
            if (type === 'yt_playlist') {
                const playlist = await playdl.playlist_info(url, { incomplete: true });
                const videos = await playlist.all_videos();
                
                return new Playlist({
                    source: this.source,
                    name: playlist.title,
                    url: playlist.url,
                    thumbnail: playlist.thumbnail?.url,
                    songs: videos.map(video => new Song({
                        plugin: this,
                        source: this.source,
                        id: video.id,
                        name: video.title,
                        url: video.url,
                        thumbnail: video.thumbnails[0]?.url,
                        duration: video.durationInSec,
                        uploader: {
                            name: video.channel?.name,
                            url: video.channel?.url
                        }
                    }, options))
                }, options);
            }

            const videoInfo = await playdl.video_info(url);
            const video = videoInfo.video_details;

            return new Song({
                plugin: this,
                source: this.source,
                id: video.id,
                name: video.title,
                url: video.url,
                thumbnail: video.thumbnails[0]?.url,
                duration: video.durationInSec,
                uploader: {
                    name: video.channel?.name,
                    url: video.channel?.url
                }
            }, options);
        } catch (error) {
            console.error("[PlayDlPlugin] Resolve Error:", error);
            throw error;
        }
    }

    async getStreamURL(song) {
        try {
            console.log(`[PlayDlPlugin] Getting stream for: ${song.name}`);
            const stream = await playdl.stream(song.url, { 
                quality: 2,
                discordPlayerCompatible: true 
            });
            if (!stream) throw new Error("play-dl failed to generate stream");
            return stream.stream;
        } catch (err) {
            console.error("[PlayDlPlugin] Stream Error:", err);
            throw err;
        }
    }
}

module.exports = { PlayDlPlugin };
