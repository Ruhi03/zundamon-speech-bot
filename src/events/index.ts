import { ready } from './ready';
import { interactionCreate } from './interactionCreate';
import { messageCreateEvent } from './messageCreate';

export const events = [
    ready,
    interactionCreate,
    messageCreateEvent
];