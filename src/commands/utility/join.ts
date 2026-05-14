import { SlashCommand } from "@/types/slashCommand.js";
import { joinVoiceChannel, VoiceConnectionStatus } from '@discordjs/voice';
import { GuildMember } from 'discord.js';

export const joinCommand: SlashCommand = {
    name: 'join',
    description: '봇을 현재 있는 음성 채널로 부릅니다!',
    execute: async (client, interaction) => {
        const member = interaction.member as GuildMember;
        const voiceChannel = member.voice.channel;
        const guildId = interaction.guildId!;

        // 🌟 방어막: 유저가 음성 채널에 없을 때 예외 처리!
        if (!voiceChannel) {
            await interaction.reply({ content: '먼저 음성 채널에 접속해줘のだ!', ephemeral: true });
            return;
        }

        const connection = joinVoiceChannel({
            channelId: voiceChannel.id, // ! 빼도 돼! 위에서 체크했으니까!
            guildId: guildId,
            adapterCreator: interaction.guild!.voiceAdapterCreator,
            selfDeaf: true,
        });

        connection.on('stateChange', (oldState, newState) => {
            console.log(`🔌 [연결 로그]: ${oldState.status} -> ${newState.status}`);
        });

        connection.on(VoiceConnectionStatus.Ready, () => {
            console.log('Connection is in the Ready state!');
        });

        // 🌟 봇이 정상적으로 들어갔다고 답장해주기!
        await interaction.reply(`성공적으로 **${voiceChannel.name}** 채널에 접속했어のだ! 🎤`);
    }
}