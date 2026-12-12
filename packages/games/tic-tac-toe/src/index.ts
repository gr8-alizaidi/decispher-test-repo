// Server-safe entry point: rules only. The renderer is exported from "./renderer".
export { ticTacToeLogic } from './logic';
export { ticTacToe } from './module';
export { BOARD_SIZE, CELL_COUNT, type TicTacToeInput, type TicTacToeState } from './types';
