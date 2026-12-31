import {
  useSyncExternalStore,
  type PropsWithChildren,
  type ReactNode,
} from "react";

const subscribe = () => () => {};

export function ClientOnly({
  children,
  fallback = null,
}: PropsWithChildren<{
  fallback?: ReactNode;
}>) {
  const isClient = useSyncExternalStore(
    subscribe,
    () => true, // client
    () => false, // server and hydration
  );

  return isClient ? children : fallback;
}
