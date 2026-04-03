import { createClerkClient } from "@clerk/backend";
import { ENV } from "./env";

export const clerkClient = createClerkClient({
  secretKey: ENV.clerkSecretKey,
});
