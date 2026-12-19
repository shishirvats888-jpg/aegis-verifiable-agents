import "./globals.css";
import Script from "next/script";

export const metadata = {
  title: "AEGIS Verifiable Agents - T3N DID & On-Chain Security Passport",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/assistant.css" />
      </head>
      <body>
        {children}
        <section
          id="assistant"
          className="assistant"
          aria-labelledby="assistant-heading"
        >
          <h2 id="assistant-heading">Ask AEGIS Verifiable Agents</h2>
          <p>
            Ask about AEGIS-ZK verifiable autonomous agents, T3N DID passports,
            and x402 execution guardrails.
          </p>
          <p className="assistant-note">
            Your messages and this page&apos;s data go to the LLM provider you
            choose in the settings below. You confirm anything that cannot be
            undone before it happens.
          </p>
          <p id="assistant-status" role="status">
            Connecting the assistant—If this message stays, the assistant could
            not load. You can still use the page directly.
          </p>
          <div id="agent-app">
            <div data-ns-slot="header"></div>
            <div className="assistant-panels">
              <div data-ns-slot="chat"></div>
              <div data-ns-slot="agents"></div>
            </div>
            <div data-ns-slot="settings"></div>
          </div>
        </section>
        <Script src="/site.js" type="module" strategy="afterInteractive" />
      </body>
    </html>
  );
}
