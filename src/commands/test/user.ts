import { GuildMember } from "discord.js"; // 🌟 이거 맨 위에 꼭 추가해 줘のだ!
import { SlashCommand } from "@/types/slashCommand.js";

export const userCommand: SlashCommand = {
	name: 'user', // 🌟 uesr 로 오타 난 거 수정했어のだ!
	description: 'Provides information about the user.',
	execute: async (client, interaction) => {

		// 2. 타입 단언(Type Assertion): "이거 무조건 GuildMember니까 안심해!" 라고 선언해 줘!
		const member = interaction.member as GuildMember;

		// 3. joinedAt은 날짜(Date) 객체니까, 사람이 읽기 편하게 .toLocaleDateString()을 붙여주면 더 예뻐のだ!
		await interaction.reply(
			`This command was run by **${interaction.user.username}**, who joined on **${member.joinedAt?.toLocaleDateString()}**.`
		);
	}
}