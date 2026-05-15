import { pingCommand } from './test/ping.js';
import { serverCommand } from './test/server.js';
import { userCommand } from './test/user.js';
import { joinCommand } from './utility/join.js';
import { setChannelCommand } from './utility/setChannel.js';

export const commands = [
    pingCommand,
    serverCommand,
    userCommand,
    joinCommand,
    setChannelCommand
];