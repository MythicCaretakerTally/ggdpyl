// free signals: https://194-242-56-10.sslip.io/m/gh
import App from "@gleam/app/src/App.tsx";
import { createExtensionAppPlatform } from "@/src/adapters/app-platform";
import { mountRoot } from "@/src/mount-root";
import "@gleam/app/src/app.css";

mountRoot(<App layout="sidepanel" />, createExtensionAppPlatform("sidepanel"));
