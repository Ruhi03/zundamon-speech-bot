import { Message } from "discord.js";
import { getAttachmentSummary } from './getAttachmentSummary.js';
import { applyTextFilters } from './applyTextFilters.js';

export function processMessageContent(msg: Message): string {
    const rawText = msg.content.trim();

    // 1. 텍스트가 없을 때의 처리
    if (!rawText) {
        // 첨부파일이 있으면 요약 반환, 없으면 빈 문자열 반환
        return msg.attachments.size > 0 ? getAttachmentSummary(msg.attachments) : '';
    }

    // 2. 텍스트가 있을 때는 필터 파이프라인에 넣고 돌리기!
    return applyTextFilters(rawText);
}