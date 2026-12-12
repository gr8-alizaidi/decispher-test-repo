/**
 * Adapter over an ad network. The Google H5 Games Ads adapter will implement this once the
 * AdSense account is approved. It must request child-directed treatment.
 */
export interface AdProvider {
  showInterstitial(placement: 'match-end'): Promise<void>;
}

export const noopAdProvider: AdProvider = { showInterstitial: async () => {} };
