import type { ClientIdentity } from "@earendil-works/pi-ai";
import type { GoogleAiUltraClient } from "@earendil-works/pi-ai/providers/google-ai-ultra";
import { VERSION } from "../config.ts";

/** Upstream's desktop client is approved for pi only. */
export function googleAiUltraClient(): GoogleAiUltraClient | undefined {
	const clientId = process.env.PINF_GOOGLE_CLIENT_ID;
	const clientSecret = process.env.PINF_GOOGLE_CLIENT_SECRET;
	return clientId && clientSecret ? { clientId, clientSecret } : undefined;
}

export function getClientIdentity(): ClientIdentity {
	return {
		userAgent: { custom: `pinf/${VERSION}` },
		version: VERSION,
		client: "pi-infinity",
		attribution: { name: "Pi Infinity", url: "https://codex-infinity.com", categories: ["cli-agent"] },
	};
}
