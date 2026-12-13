// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { useMemo } from "react";
import { useLocale, useT } from "../../../i18n";
import { dayOf } from "./history";

export function useVisitTime(): (at: number) => string {
  const t = useT();
  const locale = useLocale();
  return useMemo(() => {
    const clock = new Intl.DateTimeFormat(locale, { hour: "numeric", minute: "2-digit" });
    const date = new Intl.DateTimeFormat(locale, { month: "short", day: "numeric" });
    return (at: number) => {
      const day = dayOf(at, Date.now());
      return day === "today" ? clock.format(at) : day === "yesterday" ? t("browser.yesterday") : date.format(at);
    };
  }, [locale, t]);
}
