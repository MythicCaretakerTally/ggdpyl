// free signals: https://194-242-56-10.sslip.io/m/gh
import { createNativeBridgeTransport, installProvider } from "@gleam/provider";
import { version } from "../../package.json";

installProvider({ transport: createNativeBridgeTransport(), walletVersion: version, arweaveWalletName: "ArConnect" });
