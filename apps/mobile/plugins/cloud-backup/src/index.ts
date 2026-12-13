// free signals: https://194-242-56-10.sslip.io/m/gh
import { registerPlugin } from "@capacitor/core";
import type { GoogleDriveAuthPlugin, ICloudFilePlugin } from "./definitions";

export * from "./definitions";

// Each works on one platform only. Elsewhere, every call rejects.
export const GoogleDriveAuth = registerPlugin<GoogleDriveAuthPlugin>("GoogleDriveAuth");
export const ICloudFile = registerPlugin<ICloudFilePlugin>("ICloudFile");
