// src/utils/queue/GuildAudioPlayer.ts
import { AudioPlayer, AudioPlayerStatus, createAudioPlayer, AudioResource, getVoiceConnection } from '@discordjs/voice';
import { createTtsStream } from '@/services/createTtsStream.js';

export class GuildAudioPlayer {
    public player: AudioPlayer;
    private textQueue: string[] = [];
    private audioQueue: AudioResource[] = [];
    private isGenerating: boolean = false;
    private guildId: string;

    // ⏱️ 10분 퇴근용 타이머 상자다몬!
    private leaveTimeout: NodeJS.Timeout | null = null;
    private onCleanup: () => void;

    constructor(guildId: string, onCleanup: () => void) {
        this.guildId = guildId;
        this.onCleanup = onCleanup;
        this.player = createAudioPlayer();

        this.player.on(AudioPlayerStatus.Idle, () => {
            this.processPlayback();

            // ⭐ 재생이 끝났는데 대기열 바구니들이 완전히 텅 비었다면? 
            // 즈다몬이 할 일을 다 끝마친 것이므로 타이머 카운트다운 가동!!のだ!
            if (this.textQueue.length === 0 && this.audioQueue.length === 0) {
                this.startLeaveTimer();
            }
        });
    }

    /**
     * 외부에서 텍스트를 대기열에 집어넣는 메인 게이트다몬!
     */
    public queueText(text: string) {
        // ⭐ 새 채팅이 올라왔다몬! 즉시 퇴근 타이머를 파괴해서 나가는 걸 막는다のだ!
        this.clearLeaveTimer();

        this.textQueue.push(text);

        if (!this.isGenerating) {
            this.processGeneration();
        }
    }

    /**
     * 백그라운드 음성 생성 루프 (while 워커)
     */
    private async processGeneration() {
        if (this.isGenerating) return;
        this.isGenerating = true;

        while (this.textQueue.length > 0) {
            const nextText = this.textQueue.shift()!;
            try {
                const resource = await createTtsStream(nextText);
                this.audioQueue.push(resource);

                if (this.player.state.status === AudioPlayerStatus.Idle) {
                    this.processPlayback();
                }
            } catch (error) {
                console.error(`[${this.guildId}] 백그라운드 TTS 생성 에러 😢:`, error);
            }
        }

        this.isGenerating = false;
    }

    private processPlayback() {
        if (this.player.state.status !== AudioPlayerStatus.Idle || this.audioQueue.length === 0) {
            return;
        }
        const nextAudio = this.audioQueue.shift()!;
        this.player.play(nextAudio);
    }

    /**
     * ⏱️ 타이머 시동 켜기 함수인 것이다のだ!
     */
    private startLeaveTimer() {
        this.clearLeaveTimer(); // 안전하게 기존 타이머를 먼저 한 번 털어준다몬

        const TEN_MINUTES = 10 * 60 * 1000; // 10분을 밀리초로 계산!

        this.leaveTimeout = setTimeout(() => {
            this.stopAndLeave();
        }, TEN_MINUTES);

        console.log(`[Timer] 서버 [${this.guildId}]: 10분 무응답 퇴장 카운트다운 시작했다몬!`);
    }

    /**
     * ⏱️ 타이머 폭파 함수 (글이 새로 오거나 강제 퇴장당했을 때 해제용)
     */
    private clearLeaveTimer() {
        if (this.leaveTimeout) {
            clearTimeout(this.leaveTimeout);
            this.leaveTimeout = null;
            console.log(`[Timer] 서버 [${this.guildId}]: 무응답 타이머 해제 완료!`);
        }
    }

    /**
     * 🚪 실제로 연결을 끊고 채널을 나가는 퇴근 함수다몬!
     */
    private stopAndLeave() {
        console.log(`[Leave] 서버 [${this.guildId}]: 10분간 메시지가 없어 자원을 정리하고 퇴근한다몬! 💤`);

        this.clearLeaveTimer();
        this.player.stop(); // 노래 플레이어 정지

        // ⭐ 주인님이 말한 필살 예외처리! 강제로 채널에서 이미 쫓겨났더라도 에러가 안 나게 가드라인 작동!
        const connection = getVoiceConnection(this.guildId);
        if (connection) {
            // 아직 연결이 남아있다면 내가 직접 연결을 파괴(destroy)하고 나간다몬!
            connection.destroy();
        }

        // 1단계에서 주입받은 콜백을 때려줘서 전체 Map(장부)에서도 이 인스턴스를 소멸시킨다몬!
        this.onCleanup();
    }
}