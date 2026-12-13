// free signals: https://194-242-56-10.sslip.io/m/gh
import type { PasskeyStatus, RuntimePort } from "@gleam/core";
import { readPasskeyPrf } from "../../../passkey/webauthn";

export async function unlockWithPasskey(
  runtime: RuntimePort,
  status: Extract<PasskeyStatus, { enrolled: true }>,
): Promise<{ unlockedWalletIds: string[] }> {
  const prfOutput = await readPasskeyPrf(status);
  return runtime.send<{ credentialId: string; prfOutput: string }, { unlockedWalletIds: string[] }>({
    type: "unlockWithPasskey",
    payload: { credentialId: status.credentialId, prfOutput },
  });
}
