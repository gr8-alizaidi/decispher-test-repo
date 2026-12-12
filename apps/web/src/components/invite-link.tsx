'use client';

import { useState } from 'react';
import { analytics } from '@/lib/services';

export function InviteLink({ gameId, url }: { gameId: string; url: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      analytics.track({ name: 'invite_link_copied', gameId });
    } catch {
      // Clipboard access can be refused; the link stays selectable.
    }
  };

  return (
    <div className="bg-panel mb-4 flex flex-wrap items-center gap-3 rounded-2xl p-4">
      <input
        readOnly
        value={url}
        aria-label="Invite link"
        onFocus={(event) => event.target.select()}
        className="bg-night min-w-0 flex-1 rounded-lg px-3 py-2"
      />
      <button type="button" className="btn" onClick={copy}>
        {copied ? 'Copied' : 'Copy link'}
      </button>
    </div>
  );
}
