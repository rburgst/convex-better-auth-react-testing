import { createAuthClient } from "better-auth/react";
import {
  convexClient,
  crossDomainClient,
} from "@convex-dev/better-auth/client/plugins";
import { magicLinkClient, emailOTPClient } from "better-auth/client/plugins";

const siteUrl = import.meta.env.VITE_CONVEX_SITE_URL
console.log("SITE site url", siteUrl)

export const authClient = createAuthClient({
  baseURL: siteUrl,
  plugins: [
    magicLinkClient(),
    emailOTPClient(),
    crossDomainClient(),
    convexClient(),
  ],
});
