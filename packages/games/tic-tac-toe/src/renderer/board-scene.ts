import type { PlayerId } from '@repo/game-sdk';
import * as Phaser from 'phaser';
import { BOARD_SIZE, CELL_COUNT, type TicTacToeState } from '../types';

export const BOARD_PIXELS = 480;
const CELL_PIXELS = BOARD_PIXELS / BOARD_SIZE;
const GAP = 8;

const MARKS: Partial<Record<PlayerId, { symbol: string; color: string }>> = {
  p1: { symbol: 'X', color: '#22d3ee' },
  p2: { symbol: 'O', color: '#f472b6' },
};

export class BoardScene extends Phaser.Scene {
  #marks: Phaser.GameObjects.Text[] = [];
  #state: TicTacToeState | null = null;

  constructor(private readonly onCell: (cell: number) => void) {
    super('board');
  }

  create(): void {
    this.#marks = Array.from({ length: CELL_COUNT }, (_, cell) => this.#createCell(cell));
    this.#draw();
  }

  /** Safe to call before the scene has finished booting. */
  show(state: TicTacToeState): void {
    this.#state = state;
    this.#draw();
  }

  #createCell(cell: number): Phaser.GameObjects.Text {
    const x = (cell % BOARD_SIZE) * CELL_PIXELS + CELL_PIXELS / 2;
    const y = Math.floor(cell / BOARD_SIZE) * CELL_PIXELS + CELL_PIXELS / 2;

    this.add
      .rectangle(x, y, CELL_PIXELS - GAP, CELL_PIXELS - GAP, 0x1e1b4b)
      .setInteractive({ useHandCursor: true })
      .on('pointerdown', () => this.onCell(cell));

    return this.add
      .text(x, y, '', { fontFamily: 'system-ui, sans-serif', fontSize: '96px', fontStyle: 'bold' })
      .setOrigin(0.5);
  }

  #draw(): void {
    this.#marks.forEach((text, cell) => {
      const player = this.#state?.board[cell];
      const mark = player ? MARKS[player] : undefined;
      text.setText(mark?.symbol ?? '');
      if (mark) text.setColor(mark.color);
    });
  }
}
