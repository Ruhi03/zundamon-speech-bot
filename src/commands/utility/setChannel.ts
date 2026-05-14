import { SlashCommand } from "@/types/slashCommand.js";
import { ConfigService } from "@/services/configService.js";

export const setChannelCommand: SlashCommand = {
    name: "채널_설정",
    description: "즌다몬이 메시지를 읽어줄 채널을 현재 채널로 설정하는 것이다!",
    execute: async (client, interaction) => {
        const guildId = interaction.guildId;
        const channelId = interaction.channelId;

        if (!guildId || !channelId) {
            await interaction.reply({
                content: "이 명령어는 서버 내의 채널에서만 사용할 수 있는 것이다!",
                ephemeral: true
            });
            return;
        }

        ConfigService.setTtsChannel(guildId, channelId);

        console.info(`[설정] 서버(${guildId})의 TTS 채널이 ${channelId}로 설정되었다몬!`);

        await interaction.reply({
            content: `이제부터 이 채널(<#${channelId}>)의 채팅을 즌다몬이 읽어주겠다몬!`,
        });
    }
};