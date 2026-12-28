import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AuthControl from "@/app/components/auth-control";
import SiteHeader from "@/app/components/site-header";

export const metadata: Metadata = {
  title: "Sign in | LUMEO SERVICES (U) LIMITED",
  description: "Sign in securely with your Google account.",
};

export default function LoginPage() {
  return (
    <main className="login-page">
      <SiteHeader />
      <section className="login-panel">
        <Image src="/lumeo-services-logo.png" alt="LUMEO SERVICES (U) LIMITED" width={768} height={768} />
        <div className="section-kicker">Welcome</div>
        <h1>Sign in to Lumeo Services</h1>
        <p>Use your Google account to sign in securely.</p>
        <AuthControl />
        <Link className="login-home-link" href="/">Return to the home page</Link>
      </section>
    </main>
  );
}
