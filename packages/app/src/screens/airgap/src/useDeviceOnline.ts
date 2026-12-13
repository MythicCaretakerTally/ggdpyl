// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { useEffect, useState } from "react";
import type { ConnectivityPort } from "../../../app-platform/types";

/** What the OS says about the connection, or `false` where the shell can't tell. */
export function useDeviceOnline(connectivity: ConnectivityPort | undefined): boolean {
  const [online, setOnline] = useState(false);
  useEffect(() => connectivity?.subscribe(setOnline), [connectivity]);
  return online;
}
