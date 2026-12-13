// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export function pluginErrorCode(error: unknown): unknown {
  return (error as { code?: unknown } | null)?.code;
}
