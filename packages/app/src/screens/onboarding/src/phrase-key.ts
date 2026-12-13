// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { runKeyWorker } from "./run-key-worker";

/**
 * Derives the keyfile for a checked recovery phrase. Injected into
 * `ImportPhrase` so tests can stand in for the real derivation, which
 * takes up to minutes. The keyfile stays opaque here, as in the keyfile
 * import: `importWallet` validates it in the background.
 */
export type DerivePhraseKey = (words: readonly string[], signal: AbortSignal) => Promise<unknown>;

/** Runs the derivation in `phrase-key.worker.ts`, a fresh worker per call. */
export const derivePhraseKey: DerivePhraseKey = (words, signal) =>
  runKeyWorker(() => new Worker(new URL("./phrase-key.worker.ts", import.meta.url), { type: "module" }), [...words], signal);
