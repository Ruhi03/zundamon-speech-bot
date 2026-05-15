import { unemojify } from 'node-emoji';
import { convertShorthands } from './convertShorthands.js';

// 링크 변환기
const replaceUrls = (text: string) => text.replace(/https?:\/\/[^\s]+/g, '링크');

// 커스텀 이모지 변환기
const replaceCustomEmojis = (text: string) =>
    text.replace(/<a?:([^:]+):(\d+)>/g, (match, name) => name.replace(/_/g, ' '));

// 유니코드 & 쇼트코드 이모지 변환기
const replaceUnicodeEmojis = (text: string) => {
    const unEmojified = unemojify(text);
    return unEmojified.replace(/:([a-zA-Z0-9_+-]+):/g, (match, name) => name.replace(/_/g, ' '));
};

// 공백 청소기
const cleanupSpaces = (text: string) => text.replace(/\s+/g, ' ').trim();

export function applyTextFilters(text: string): string {
    let result = text;

    result = replaceUrls(result);
    result = replaceCustomEmojis(result);
    result = replaceUnicodeEmojis(result);
    result = cleanupSpaces(result);
    result = convertShorthands(result);

    return result;
}