import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aegis Protocol — Verifiable Confidential AI",
  description:
    "Confidential AI agent execution with cryptographic attestations, simulated TEE, and on-chain verification.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div style={{ position: "relative", zIndex: 1 }}>
          <Nav />
          {children}
        </div>
      </body>
    </html>
  );
}

function Nav() {
  return (
    <nav className="glass" style={{
      position: "sticky", top: 0, zIndex: 50,
      borderBottom: "1px solid rgba(255,255,255,0.07)",
      padding: "0 2rem",
    }}>
      <div style={{
        maxWidth: 1280, margin: "0 auto",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: 64,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {/* Shield icon */}
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: "linear-gradient(135deg, #06b6d4, #7c3aed)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 18, boxShadow: "0 0 16px rgba(6,182,212,0.4)",
          }}>🛡️</div>
          <span style={{ fontWeight: 800, fontSize: "1.1rem", letterSpacing: "-0.02em" }}>
            <span className="gradient-text">Aegis</span>{" "}
            <span style={{ color: "var(--text-secondary)", fontWeight: 400 }}>Protocol</span>
          </span>
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          {[
            { label: "Submit", href: "/submit" },
            { label: "Agents", href: "/agents" },
            { label: "Verifications", href: "/verifications" },
          ].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              style={{
                padding: "0.4rem 1rem",
                borderRadius: 8,
                color: "var(--text-secondary)",
                textDecoration: "none",
                fontSize: "0.875rem",
                fontWeight: 500,
                transition: "color 0.2s",
              }}
              onMouseEnter={e => ((e.target as HTMLElement).style.color = "var(--text-primary)")}
              onMouseLeave={e => ((e.target as HTMLElement).style.color = "var(--text-secondary)")}
            >
              {label}
            </a>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div className="pulse-dot" style={{
            width: 8, height: 8, borderRadius: "50%",
            background: "#10b981", boxShadow: "0 0 8px #10b981",
          }} />
          <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>Enclave Active</span>
        </div>
      </div>
    </nav>
  );
}
