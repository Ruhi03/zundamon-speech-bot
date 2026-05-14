import { db } from '@/data/database.js';

export const ConfigService = {
    setTtsChannel: (guildId: string, channelId: string) => {
        const stmt = db.prepare('INSERT OR REPLACE INTO guild_settings (guild_id, channel_id) VALUES (?, ?)');
        stmt.run(guildId, channelId);
    },

    getTtsChannel: (guildId: string): string | null => {
        const stmt = db.prepare('SELECT channel_id FROM guild_settings WHERE guild_id = ?');
        const row = stmt.get(guildId) as { channel_id: string } | undefined;
        return row ? row.channel_id : null;
    }
};