import { Events, Message } from "discord.js";
import { BotEvent } from '@/types/events';
import { ConfigService } from "@/services/configService";
import { ensureVoiceConnection } from '@/utils/ensureVoiceConnection';
import { ensureAudioPlayer } from '@/utils/ensureAudioPlayer';
import { createTtsStream } from '@/services/createTtsStream';

export const messageCreateEvent: BotEvent<Events.MessageCreate> = {
    name: Events.MessageCreate,
    execute: async (msg: Message) => {
        // 봇이 쓴 메시지거나 서버 메시지가 아니면 무시
        if (msg.author.bot || !msg.guildId) return;

        // 🔥 핵심: 파일 대신 메모리 오브젝트(ttsChannels)에서 채널 확인!
        // const targetChannelId = ttsChannels[msg.guildId];
        const targetChannelId = ConfigService.getTtsChannel(msg.guildId);

        // 등록된 채널이 아니면 조용히 넘어간다몬
        if (targetChannelId !== msg.channelId) return;

        // ... (아래 코드는 네가 짠 완벽한 로직 그대로인 것이다!) ...
        const textToRead = msg.content.trim();
        if (!textToRead) return;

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