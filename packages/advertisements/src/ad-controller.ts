import type { AdProvider } from './ad-provider';

export interface AdPolicy {
  readonly minIntervalMs: number;
}

export interface AdContext {
  readonly isPremium: boolean;
  readonly isMultiplayerMatchActive: boolean;
}

export const defaultAdPolicy: AdPolicy = { minIntervalMs: 3 * 60_000 };

/** The only route to showing ads, so placement rules apply to every game. */
export class AdController {
  #lastShownAt: number | null = null;

  constructor(
    private readonly provider: AdProvider,
    private readonly policy: AdPolicy = defaultAdPolicy,
    private readonly now: () => number = Date.now,
  ) {}

  async showMatchEndAd(context: AdContext): Promise<boolean> {
    if (!this.#isAllowed(context)) return false;
    this.#lastShownAt = this.now();
    try {
      await this.provider.showInterstitial('match-end');
      return true;
    } catch {
      return false;
    }
  }

  #isAllowed({ isPremium, isMultiplayerMatchActive }: AdContext): boolean {
    if (isPremium || isMultiplayerMatchActive) return false;
    return (
      this.#lastShownAt === null || this.now() - this.#lastShownAt >= this.policy.minIntervalMs
    );
  }
}
