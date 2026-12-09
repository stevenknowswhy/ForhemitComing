"use client";

import { ConvexProvider, ConvexReactClient } from "convex/react";
import { ReactNode, useMemo } from "react";

const clientCache = new Map<string, ConvexReactClient>();

function getConvexClient(convexUrl: string): ConvexReactClient {
  let client = clientCache.get(convexUrl);
  if (!client) {
    client = new ConvexReactClient(convexUrl);
    clientCache.set(convexUrl, client);
  }
  return client;
}

export function ConvexClientProvider({
  children,
  convexUrl,
}: {
  children: ReactNode;
  convexUrl: string;
}) {
  const client = useMemo(() => getConvexClient(convexUrl), [convexUrl]);

  return <ConvexProvider client={client}>{children}</ConvexProvider>;
}
