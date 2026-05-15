import { Events, Message } from "discord.js";
import { BotEvent } from '@/types/events.js';
import { ConfigService } from "@/services/configService.js";
import { createTtsStream } from '@/services/createTtsStream.js';
import { ensureAudioPlayer } from '@/utils/ensureAudioPlayer.js';
import { ensureVoiceConnection } from '@/utils/ensureVoiceConnection.js';
import { processMessageContent } from '@/utils/text/index.js';

export const messageCreateEvent: BotEvent<Events.MessageCreate> = {
    name: Events.MessageCreate,
    execute: async (msg: Message) => {
        // 봇이 쓴 메시지는 무시
        if (msg.author.bot) return;

        // 서버 메시지가 아니면 무시
        if (!msg.guildId) return;

        // 등록된 채널이 아니면 무시
        if (ConfigService.getTtsChannel(msg.guildId) !== msg.channelId) return;
        
        // 메시지 내용을 TTS로 생성하기 전에 필터링
        const textToRead = processMessageContent(msg);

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