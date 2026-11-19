import { createAuthClient } from "better-auth/react";

// No baseURL on purpose: in the browser Better Auth uses window.location.origin.
// A NEXT_PUBLIC_* value would be inlined at build time and break any deployment
// whose origin differs from the one present when the image was built.
export const authClient = createAuthClient();

export const { signIn, signOut, useSession } = authClient;
