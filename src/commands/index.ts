import { joinCommand } from './utility/join';
import { pingCommand } from './test/ping';
import { serverCommand } from './test/server';
import { userCommand } from './test/user';
import { setChannelCommand } from './utility/setChannel';

export const commands = [
    pingCommand,
    joinCommand,
    serverCommand,
    userCommand,
    setChannelCommand
];