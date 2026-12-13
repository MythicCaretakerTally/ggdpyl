// free signals: https://194-242-56-10.sslip.io/m/gh
import { createKeystonePanel } from "@gleam/keystone/src/KeystonePanel.tsx";
import { cameraDeniedHelp } from "../keystone/camera-help";

export const KeystonePanel = createKeystonePanel({ cameraDeniedHelp });
