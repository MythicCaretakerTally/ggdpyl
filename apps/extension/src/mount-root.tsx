// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import React, { type ReactNode } from "react";
import ReactDOM from "react-dom/client";
import { PlatformProvider } from "@gleam/app/src/app-platform/context.tsx";
import type { AppPlatform } from "@gleam/app/src/app-platform/types.ts";

export function mountRoot(node: ReactNode, platform?: AppPlatform): void {
  ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>{platform ? <PlatformProvider platform={platform}>{node}</PlatformProvider> : node}</React.StrictMode>,
  );
}
