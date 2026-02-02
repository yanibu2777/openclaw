import { ProxyAgent, fetch as undiciFetch } from "undici";
import { wrapFetchWithAbortSignal } from "../infra/fetch.js";

export function makeProxyFetch(proxyUrl: string): typeof fetch {
  const agent = new ProxyAgent(proxyUrl);
  const proxyFetch = ((input: RequestInfo | URL, init?: RequestInit) => {
    const base = init ? { ...init } : {};
    return undiciFetch(
      input as Parameters<typeof undiciFetch>[0],
      {
        ...base,
        dispatcher: agent,
      } as Parameters<typeof undiciFetch>[1],
    ) as unknown as Promise<Response>;
  }) as typeof fetch;
  return wrapFetchWithAbortSignal(proxyFetch);
}
