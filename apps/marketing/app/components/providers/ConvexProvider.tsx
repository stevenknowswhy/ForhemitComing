"use client";

import { ConvexProvider, ConvexReactClient } from "convex/react";
import { ReactNode, useEffect, useMemo } from "react";

export function ConvexClientProvider({
  children,
  convexUrl,
}: {
  children: ReactNode;
  convexUrl: string;
}) {
  const client = useMemo(
    () => new ConvexReactClient(convexUrl),
    [convexUrl],
  );

  useEffect(() => {
    return () => {
      void client.close();
    };
  }, [client]);

  return <ConvexProvider client={client}>{children}</ConvexProvider>;
}
