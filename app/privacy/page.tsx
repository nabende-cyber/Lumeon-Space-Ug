import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/app/components/site-footer";
import SiteHeader from "@/app/components/site-header";

export const metadata: Metadata = {
  title: "Privacy Policy | LUMEO SERVICES (U) LIMITED",
  description: "Learn how LUMEO SERVICES (U) LIMITED handles information when you use this website.",
};

export default function PrivacyPage() {
  return (
    <main className="privacy-page">
      <SiteHeader />
      <article className="privacy-content">
        <div className="section-kicker">Your information</div>
        <h1>Privacy Policy</h1>
        <p className="privacy-updated">Last updated: December 25, 2026</p>
        <p>This page explains how LUMEO SERVICES (U) LIMITED handles information through this website.</p>

        <h2>Quote requests</h2>
        <p>When you complete the quote form, the information you enter is used to prepare a message for WhatsApp. The message opens for you to review and send. This website does not submit quote requests to or store them in a company database.</p>

        <h2>Google sign-in</h2>
        <p>If you choose Google sign-in, Google provides account information such as your name, email address and profile image so the sign-in session can work. This website uses NextAuth to manage the session and does not connect to a database to store user accounts. Google handles your account according to its own privacy policy.</p>

        <h2>Third-party services</h2>
        <p>WhatsApp and Google are third-party services. If you choose to use them, information you share with those services is handled under their respective privacy terms and policies.</p>

        <h2>Contact</h2>
        <p>For questions about this policy or information shared through this website, contact LUMEO SERVICES (U) LIMITED at <a href="tel:+256750015053">+256 750 015 053</a> or <a href="https://wa.me/256750015053" target="_blank" rel="noreferrer">WhatsApp</a>.</p>

        <Link className="button-cta privacy-home-link" href="/">Return to Home</Link>
      </article>
      <SiteFooter />
    </main>
  );
}
