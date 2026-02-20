import { getServerSession } from "next-auth/next";
import { authOptions } from "./auth";

/** JWT decryption fails when NEXTAUTH_SECRET changed or is missing; return null so callers get 401. */
function isJwtDecryptionError(error: unknown): boolean {
  if (error instanceof Error) {
    return (
      error.name === "JWEDecryptionFailed" ||
      error.message?.includes("decryption operation failed") === true
    );
  }
  return false;
}

export async function getServerSessionWithAuth() {
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const session = await getServerSession(authOptions as any);
    return session;
  } catch (error) {
    if (isJwtDecryptionError(error)) {
      // Session cookie was encrypted with a different/missing NEXTAUTH_SECRET. User must sign out and sign in again.
      return null;
    }
    console.error("Error getting server session:", error);
    return null;
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function checkAdminAuth(session: any) {
  return session && session.user && session.user.role === "admin";
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function checkSellerAuth(session: any) {
  return session && session.user && session.user.role === "seller";
}
