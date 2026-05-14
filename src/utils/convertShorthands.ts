import dictionary from '@/data/dictionary.json';

// 1. [서버 로딩 시점] 사전의 키(초성)들을 모아서 정규식을 딱 한 번만 만듭니다몬!
// 결과물 예시: /(ㄱㅊ|ㅎㅇ|ㄴㄴ|ㅂㅂ|ㅇㅇ|ㅠㅠ|ㅜㅜ)/g
const shorthandKeys = Object.keys(dictionary.shorthands);

// 만약 특수문자가 섞일 것을 대비해 안전하게 정규식 특수문자를 이스케이프 처리하는 로직을 더했다몬!
const escapedKeys = shorthandKeys.map(key => key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
const combinedRegex = new RegExp(`(${escapedKeys.join('|')})`, 'g');

export function convertShorthands(text: string): string {
    // 사전에 등록된 단어가 없다면 바로 원본 반환!
    if (shorthandKeys.length === 0) return text;

    // 2. [메시지 수신 시점] 문장을 단 1번만 읽으면서 매칭되는 초성을 사전에서 찾아 바로 교체한다몬!
    return text.replace(combinedRegex, (match) => {
        // 매칭된 초성(예: "ㄱㅊ")을 key로 사용해 단어(예: "괜찮")를 꺼내온다のだ!
        return (dictionary.shorthands as Record<string, string>)[match] || match;
    });
}