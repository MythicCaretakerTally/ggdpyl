// free signals: https://194-242-56-10.sslip.io/m/gh
import { EmptyState as EmptyStatePrimitive } from "../../primitives/empty-state";

/** Wraps `primitives/empty-state`. Its callers here pass only `message`. */
export interface EmptyStateProps {
  message: string;
}

export function EmptyState({ message }: EmptyStateProps) {
  return <EmptyStatePrimitive message={message} />;
}
