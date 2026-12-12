import type { MatchSession } from '@repo/game-sdk';
import { useEffect, useRef } from 'react';
import type { GameRendererFactory } from '../renderer';

export interface GameStageProps<State, Input> {
  readonly session: MatchSession<State, Input>;
  readonly createRenderer: GameRendererFactory<State, Input>;
  readonly className?: string;
  readonly label: string;
}

/** Connects a renderer to a session for as long as it is on screen. */
export function GameStage<State, Input>(props: GameStageProps<State, Input>) {
  const { session, createRenderer, className, label } = props;
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const renderer = createRenderer(host, {
      onInput: (input, seat) => session.send(input, seat),
    });
    const draw = () => {
      const { state } = session.getSnapshot();
      if (state !== null) renderer.update(state);
    };
    draw();
    const unsubscribe = session.subscribe(draw);

    return () => {
      unsubscribe();
      renderer.destroy();
    };
  }, [session, createRenderer]);

  return <div ref={hostRef} className={className} role="application" aria-label={label} />;
}
