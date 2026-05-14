import { joinCommand } from './utility/join.js';
import { pingCommand } from './test/ping.js';
import { serverCommand } from './test/server.js';
import { userCommand } from './test/user.js';
import { setChannelCommand } from './utility/setChannel.js';

export const commands = [
    pingCommand,
    joinCommand,
    serverCommand,
    userCommand,
    setChannelCommand
];