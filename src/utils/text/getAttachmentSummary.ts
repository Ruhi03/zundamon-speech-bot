import { Attachment, Collection } from 'discord.js';

const koreanNumbers = [
    "한", "두", "세", "네", "다섯", "여섯", "일곱", "여덟", "아홉", "열"
];

export function getAttachmentSummary(attachments: Collection<string, Attachment>): string {
    let imageCount = 0;
    let videoCount = 0;
    let fileCount = 0;

    attachments.forEach(attachment => {
        const type = attachment.contentType || '';
        if (type.startsWith('image/')) {
            imageCount++;
        } else if (type.startsWith('video/')) {
            videoCount++;
        } else {
            fileCount++;
        }
    });

    const parts = [];

    if (imageCount > 0) parts.push(`사진 ${koreanNumbers[imageCount - 1]}장`);
    if (videoCount > 0) parts.push(`영상 ${koreanNumbers[videoCount - 1]}개`);
    if (fileCount > 0) parts.push(`파일 ${koreanNumbers[fileCount - 1]}개`);

    if (parts.length > 0) {
        const lastPart = parts[parts.length - 1];
        const josa = lastPart.endsWith('장') ? '을' : '를';
        return `${parts.join(' ')}${josa} 보낸거시다!.`;
    }

    return '';
}