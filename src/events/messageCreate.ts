import { Events, Message } from "discord.js";
import { BotEvent } from '@/types/events.js';
import { ConfigService } from "@/services/configService.js";
import { ensureVoiceConnection } from '@/utils/ensureVoiceConnection.js';
import { ensureAudioPlayer } from '@/utils/ensureAudioPlayer.js';
import { createTtsStream } from '@/services/createTtsStream.js';
import { convertShorthands } from '@/utils/convertShorthands.js';



export const messageCreateEvent: BotEvent<Events.MessageCreate> = {
    name: Events.MessageCreate,
    execute: async (msg: Message) => {
        // 봇이 쓴 메시지거나 서버 메시지가 아니면 무시
        if (msg.author.bot || !msg.guildId) return;

        const targetChannelId = ConfigService.getTtsChannel(msg.guildId);

        // 등록된 채널이 아니면 조용히 넘어간다몬
        if (targetChannelId !== msg.channelId) return;

        const rawText = msg.content.trim();
        if (!rawText) return;

        const textToRead = convertShorthands(rawText);

        console.log(`[TTS] ${msg.guildId} 서버에서 재생 시도: ${textToRead}`);

        try {
            const voiceConnection = await ensureVoiceConnection(msg);
            if (!voiceConnection) return;

            const guildAudioPlayer = ensureAudioPlayer(msg.guildId);
            voiceConnection.subscribe(guildAudioPlayer);

            const resource = await createTtsStream(textToRead);
            guildAudioPlayer.play(resource);

        } catch (e) {
            console.error('TTS 재생 중 오류 발생했다몬:', e);
        }
    }
};