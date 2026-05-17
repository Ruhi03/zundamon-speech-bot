import { Events, Message } from "discord.js";
import { BotEvent } from '@/types/events.js';
import { ConfigService } from "@/services/configService.js";
import { ensureVoiceConnection } from '@/utils/ensureVoiceConnection.js';
import { processMessageContent } from '@/utils/text/index.js';
import { getGuildPlayer } from '@/utils/queue/index.js';

export const messageCreateEvent: BotEvent<Events.MessageCreate> = {
    name: Events.MessageCreate,
    execute: async (msg: Message) => {

        if (msg.author.bot) return;
        if (!msg.guildId) return;
        if (ConfigService.getTtsChannel(msg.guildId) !== msg.channelId) return;

        // 2. 메시지 내용을 TTS로 생성하기 전에 예쁘게 필터링
        const textToRead = processMessageContent(msg);

        // (선택 사항) 만약 텍스트가 텅 비었다면 (사진만 보냈거나 등) 여기서 차단!
        if (!textToRead || textToRead.trim() === '') return;

        console.log(`[TTS] ${msg.guildId} 서버에서 큐에 추가됨: ${textToRead}`);

        try {
            const voiceConnection = await ensureVoiceConnection(msg);
            if (!voiceConnection) return; // 채널 연결 실패 시 스킵

            const guildPlayer = getGuildPlayer(msg.guildId);

            voiceConnection.subscribe(guildPlayer.player);

            guildPlayer.queueText(textToRead);

        } catch (e) {
            console.error('TTS 대기열 추가 중 오류 발생했다몬:', e);
        }
    }
};