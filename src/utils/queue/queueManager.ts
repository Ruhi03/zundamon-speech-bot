// src/utils/queue/queueManager.ts
import { GuildAudioPlayer } from './GuildAudioPlayer.js';

// 장부는 외부에서 직접 건들지 못하게 export를 빼고 꽁꽁 숨긴다のだ!
const guildPlayers = new Map<string, GuildAudioPlayer>();

/**
 * 🧹 장부에서 플레이어를 지우는 통합 비상 스위치
 */
export function deleteGuildPlayer(guildId: string) {
    if (guildPlayers.has(guildId)) {
        guildPlayers.delete(guildId);
        console.log(`[Queue Manager] 🧹 장부 청소 완료: 서버 [${guildId}] 대기열 메모리 완전 삭제됨!`);
    }
}

/**
 * 팩토리(Factory): 해당 서버의 전용 오디오 플레이어 객체를 가져온다몬!
 */
export function getGuildPlayer(guildId: string): GuildAudioPlayer {
    let player = guildPlayers.get(guildId);

    if (!player) {
        // 네가 만든 우아한 콜백 주입 구조 그대로 유지!
        player = new GuildAudioPlayer(guildId, () => deleteGuildPlayer(guildId));
        guildPlayers.set(guildId, player);
    }

    return player;
}