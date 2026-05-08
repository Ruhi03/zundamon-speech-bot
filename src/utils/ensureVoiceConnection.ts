import {
    joinVoiceChannel,
    getVoiceConnection,
    entersState,
    VoiceConnectionStatus,
    VoiceConnection
} from '@discordjs/voice';
import { Message } from "discord.js";

export async function ensureVoiceConnection(msg: Message): Promise<VoiceConnection | null> {
    const guildId = msg.guild!.id;
    const memberVoiceChannel = msg.member?.voice?.channel;

    // 현재 연결 조회
    let currentVoiceConnection = getVoiceConnection(guildId);
    if (currentVoiceConnection?.state.status === VoiceConnectionStatus.Destroyed) {
        currentVoiceConnection = undefined;
    }

    // (1) 멤버가 음성 채널에 있는 경우 → 그 채널로 접속 또는 이동
    if (memberVoiceChannel && memberVoiceChannel.isVoiceBased()) {
        if (!currentVoiceConnection) {
            currentVoiceConnection = joinVoiceChannel({
                channelId: memberVoiceChannel.id,
                guildId,
                adapterCreator: memberVoiceChannel.guild.voiceAdapterCreator,
                selfDeaf: true, // 봇이 남의 목소리를 들을 필요는 없으니 귀를 막는 것이다!
                selfMute: false,
            });
            // 🔌 CCTV 3: 음성 채널 연결 상태를 실시간으로 중계하기!
            currentVoiceConnection.on('stateChange', (oldState, newState) => {
                console.log(`🔌 [음성 연결 상태]: ${oldState.status} -> ${newState.status}`);
            });

            currentVoiceConnection.on('error', error => {
                console.error(`🚨 [음성 연결 치명적 에러!]:`, error);
            });
        } else if (currentVoiceConnection.joinConfig.channelId !== memberVoiceChannel.id) {
            // 다른 채널에 붙어 있으면 이동
            currentVoiceConnection.rejoin({
                channelId: memberVoiceChannel.id,
                selfDeaf: true, // 이동할 때도 귀는 막아두는 센스!
                selfMute: false,
            });
        }

        try {
            await entersState(currentVoiceConnection, VoiceConnectionStatus.Ready, 15_000);
            return currentVoiceConnection;
        } catch (error) {
            if (currentVoiceConnection.state.status === VoiceConnectionStatus.Ready) {
                return currentVoiceConnection;
            }

            console.error('🚨 음성 채널 접속 시간 초과인 것이다! 자원을 정리한다몬!', error);
            currentVoiceConnection.destroy();
            return null;
        }
    }

    // (2) 멤버가 VC에 없는 경우, 봇이 이미 붙어 있으면 그 연결을 계속 사용한다몬!
    if (currentVoiceConnection) {
        return currentVoiceConnection;
    }

    // 둘 다 아니면 안내하고 종료!
    await msg.reply('먼저 음성 채널에 들어와야 즌다몬이 찾아갈 수 있는 것이다! 🙏');
    return null;
}