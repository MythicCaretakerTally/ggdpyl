// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { usePlatform } from "../../../app-platform/context";
import { peerOriginPattern } from "./network-urls";

export function useHostAccess() {
  const { capabilities, hostPermissions } = usePlatform();
  const hasHostAccess = async (url: string): Promise<boolean> => {
    if (!capabilities.hostPermissions) return true;
    try {
      return await hostPermissions.contains([peerOriginPattern(url)]);
    } catch {
      return false;
    }
  };
  const requestHostAccess = async (url: string): Promise<boolean> => {
    if (!capabilities.hostPermissions) return true;
    try {
      return await hostPermissions.request([peerOriginPattern(url)]);
    } catch {
      return false;
    }
  };
  return { hasHostAccess, requestHostAccess };
}
