import { ready } from './ready.js';
import { interactionCreate } from './interactionCreate.js';
import { messageCreateEvent } from './messageCreate.js';

export const events = [
    ready,
    interactionCreate,
    messageCreateEvent
];