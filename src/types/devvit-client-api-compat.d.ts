/**
 * Compatibility declarations for Devvit Web 0.15 client APIs.
 *
 * The Devvit 0.15 documentation exposes these runtime APIs from the client
 * entrypoints, but some published package declaration bundles omit them.
 * These declarations restore the documented call signatures without
 * introducing runtime shims or changing the underlying Devvit imports.
 */

import '@devvit/web/client';
import '@devvit/analytics/client/reddit';

declare module '@devvit/web/client' {
  export function requestExpandedMode(
    event: MouseEvent,
    entry: string,
    options?: { title?: string },
  ): void;
}

declare module '@devvit/analytics/client/reddit' {
  export const telemetry: {
    appReady(): Promise<void>;
    startJourney(): Promise<void>;
    progress(event: { progress: number; action?: string; actionDetails?: string }): Promise<void>;
    endJourney(event: {
      complete: boolean;
      game?: { win?: boolean; score?: number };
    }): Promise<void>;
  };
}
