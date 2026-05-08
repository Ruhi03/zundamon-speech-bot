import {
    createAudioPlayer,
    NoSubscriberBehavior,
    AudioPlayer
} from '@discordjs/voice';

const players = new Map<string, AudioPlayer>();

export function ensureAudioPlayer(guildId: string): AudioPlayer {
    if (!players.has(guildId)) {
        const player = createAudioPlayer({
            behaviors: { noSubscriber: NoSubscriberBehavior.Play }
        });

        // 🚨 CCTV 1: 플레이어에서 에러가 나면 콘솔에 소리치게 만들기!
        player.on('error', error => {
            console.error(`🚨 [오디오 플레이어 에러 발생!]: ${error.message}`, error);
        });

        // 🎵 CCTV 2: 플레이어의 재생 상태가 바뀔 때마다 알려주기!
        player.on('stateChange', (oldState, newState) => {
            console.log(`🎵 [플레이어 상태]: ${oldState.status} -> ${newState.status}`);
        });

        players.set(guildId, player);
    }
    return players.get(guildId)!;
}