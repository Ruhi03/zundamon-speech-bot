import ky from 'ky';
import { Readable } from 'stream';
import { createAudioResource } from '@discordjs/voice';

export async function createTtsStream(text: string) {
    const API_BASE = process.env.API_BASE;

    const requestData = {
        target_text: text,
        target_language: "Korean", // 기본값이지만 명시적으로 적어준 것이다
        top_p: 0.7,
        temperature: 0.8
    };

    const audioArrayBuffer = await ky.post(`${API_BASE}/synthesize`, {
        json: requestData,
        timeout: 30000 // 
    }).arrayBuffer();

    const audioBuffer = Buffer.from(audioArrayBuffer);
    const audioStream = Readable.from(audioBuffer);

    return createAudioResource(audioStream);
}