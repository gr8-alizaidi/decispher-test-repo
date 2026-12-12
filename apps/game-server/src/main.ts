import { createGameServer } from './app';
import { loadConfig } from './config';
import { games } from './games';

const { port } = loadConfig(process.env);

await createGameServer(games).listen(port);
console.log(`Game server listening on :${port}`);
