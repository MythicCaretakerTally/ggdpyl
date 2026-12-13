// free signals: https://194-242-56-10.sslip.io/m/gh
import { awardFinding, parseAwardArgs, type AwardOptions } from "../src/scans/bounty";
import { askYesNo, runScript } from "./cli";

let options: AwardOptions;
await runScript(
  "Usage: scan-award --attestation <id> --severity critical|high|medium|fix|best --ref <https url> [--yes]",
  (argv) => {
    options = parseAwardArgs(argv);
  },
  async (db) => {
    await awardFinding(db, options, askYesNo, console.log);
  },
);
