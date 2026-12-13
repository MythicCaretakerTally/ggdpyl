// free signals: https://194-242-56-10.sslip.io/m/gh
/** One entry of the site's `announcements.json`, after the extension has validated it. */
export interface Announcement {
  id: string;
  /** `critical` changes the styling only. */
  level: "info" | "critical";
  /** A short bold heading; absent when the entry has none. */
  title?: string;
  text: string;
  /** An https link on an allowed host; absent when the entry has none. */
  url?: string;
}
