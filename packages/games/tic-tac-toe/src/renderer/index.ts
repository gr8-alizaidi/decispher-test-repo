import type { GameRendererFactory } from '@repo/game-ui/renderer';
import * as Phaser from 'phaser';
import type { TicTacToeInput, TicTacToeState } from '../types';
import { BOARD_PIXELS, BoardScene } from './board-scene';

export const createTicTacToeRenderer: GameRendererFactory<TicTacToeState, TicTacToeInput> = (
  host,
  { onInput },
) => {
  const scene = new BoardScene((cell) => onInput({ cell }));
  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: host,
    width: BOARD_PIXELS,
    height: BOARD_PIXELS,
    transparent: true,
    banner: false,
    audio: { noAudio: true },
    scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
    scene,
  });

  return {
    update: (state) => scene.show(state),
    destroy: () => game.destroy(true),
  };
};
