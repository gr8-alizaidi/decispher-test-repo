import { ticTacToe } from '@repo/game-tic-tac-toe';
import { GameRegistry } from './game-registry';

/** Register new online games here. */
export const games = new GameRegistry([ticTacToe]);
