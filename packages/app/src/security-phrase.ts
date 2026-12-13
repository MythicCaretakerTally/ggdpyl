// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { readSecurityPhrase, type RuntimePort, type SecurityPhrase } from "@gleam/core";

export async function fetchSecurityPhrase(runtime: RuntimePort): Promise<SecurityPhrase | null> {
  return readSecurityPhrase(await runtime.send<void, unknown>({ type: "getSecurityPhrase", payload: undefined }));
}

export async function loadSecurityPhrase(runtime: RuntimePort): Promise<SecurityPhrase | null> {
  try {
    return await fetchSecurityPhrase(runtime);
  } catch {
    return null;
  }
}
