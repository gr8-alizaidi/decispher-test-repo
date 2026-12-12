import { describe, expect, it, vi } from 'vitest';
import { AdController } from './ad-controller';

const free = { isPremium: false, isMultiplayerMatchActive: false };

function setup() {
  const showInterstitial = vi.fn(async () => {});
  let time = 0;
  const controller = new AdController({ showInterstitial }, { minIntervalMs: 1000 }, () => time);
  return { controller, showInterstitial, advance: (ms: number) => (time += ms) };
}

describe('AdController', () => {
  it('never interrupts a multiplayer match or a premium player', async () => {
    const { controller, showInterstitial } = setup();

    await controller.showMatchEndAd({ ...free, isMultiplayerMatchActive: true });
    await controller.showMatchEndAd({ ...free, isPremium: true });

    expect(showInterstitial).not.toHaveBeenCalled();
  });

  it('caps how often ads appear', async () => {
    const { controller, advance } = setup();

    expect(await controller.showMatchEndAd(free)).toBe(true);
    advance(999);
    expect(await controller.showMatchEndAd(free)).toBe(false);
    advance(1);
    expect(await controller.showMatchEndAd(free)).toBe(true);
  });
});
