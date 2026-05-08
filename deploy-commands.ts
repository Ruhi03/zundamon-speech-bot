import { Client, GatewayIntentBits } from 'discord.js';
import { commands } from './src/commands/index';

// 1. 필요한 아이디 가져오기
const guildId = process.env.GUILD_ID as string;

// 2. 명령어 등록만을 위한 임시 클라이언트(봇) 생성!
const client = new Client({ intents: [GatewayIntentBits.Guilds] });

// 3. 봇이 디스코드에 로그인 성공했을 때 실행되는 부분
client.once('ready', async (readyClient) => {
    console.log(`[배포 스크립트] ${readyClient.user.tag} 로그인 완료のだ! 🚀`);

    try {
        console.log('디스코드 서버에 슬래시 명령어를 덮어씌우는 중... ⏳');

        // 🌟 캐시에서 테스트할 서버(Guild) 찾기
        const guild = client.guilds.cache.get(guildId);

        if (guild) {
            // 네가 원했던 바로 그 코드! 기존 방식을 버리고 객체 지향적으로 등록!
            await guild.commands.set(commands);
            console.log(`성공적으로 **${commands.length}개**의 명령어를 [${guild.name}] 서버에 등록했어のだ! ✨`);
        } else {
            console.log('[경고] 봇이 해당 서버에 없거나 GUILD_ID가 잘못되었어のだ!');
        }
    } catch (error) {
        console.error('명령어 등록 중 에러가 발생했어のだ:', error);
    } finally {
        // 🌟 [매우 중요] 볼일이 끝났으니 봇 연결을 끊고 스크립트를 종료해 줘!
        client.destroy();
        console.log('명령어 등록 스크립트를 마칠게のだ! 안녕! 👋');
    }
});

// 4. 스크립트 실행 시 봇 로그인 시작!
client.login(process.env.DISCORD_TOKEN);