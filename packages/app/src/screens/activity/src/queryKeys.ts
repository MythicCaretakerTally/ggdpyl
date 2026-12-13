// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export const walletQueryKeys = {
  balances: (address: string) => [address, "balances"] as const,
  activity: (address: string) => [address, "activity"] as const,
  watchedTokens: (address: string) => [address, "watchedTokens"] as const,
  collectibles: (address: string) => [address, "collectibles"] as const,
  references: (address: string) => [address, "references"] as const,
  contacts: () => ["contacts"] as const,
};
