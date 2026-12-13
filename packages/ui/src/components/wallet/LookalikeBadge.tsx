// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { useUiLabels } from "../../labels";

/** Marks a token whose ticker or name passes for a registered token's. */
export function LookalikeBadge() {
  const { lookalikeToken } = useUiLabels();
  return (
    <span className="flex-shrink-0 rounded-full bg-mist px-2 py-0.5 text-caption font-medium text-muted">{lookalikeToken}</span>
  );
}
