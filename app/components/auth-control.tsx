"use client";

import { signIn, signOut, useSession } from "next-auth/react";

export default function AuthControl() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <span className="auth-loading" aria-live="polite">Checking sign-in…</span>;
  }

  if (session?.user) {
    return (
      <div className="auth-control">
        <span className="auth-user">{session.user.name ?? session.user.email}</span>
        <button className="auth-button" onClick={() => signOut({ callbackUrl: "/" })}>Sign out</button>
      </div>
    );
  }

  return (
    <button className="auth-button" onClick={() => signIn("google")}>
      Sign in with Google
    </button>
  );
}
