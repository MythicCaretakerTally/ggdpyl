// free signals: https://194-242-56-10.sslip.io/m/gh
import { formatFunnel, readFunnel } from "../src/points/funnel";
import { runScript } from "./cli";

await runScript(
  "Usage: funnel",
  () => {},
  async (db) => {
    console.log(formatFunnel(await readFunnel(db, new Date())));
  },
);
