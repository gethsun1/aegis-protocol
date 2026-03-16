"use client";

import Link from "next/link";

const features = [
  {
    icon: "🔐",
    title: "Confidential Execution",
    desc: "Tasks run inside a simulated TEE — inputs are never exposed in plaintext outside the enclave.",
    color: "#06b6d4",
  },
  {
    icon: "✍️",
    title: "Cryptographic Attestation",
    desc: "Every output is signed with an Ed25519 key sealed inside the enclave, producing a verifiable proof.",
    color: "#7c3aed",
  },
  {
    icon: "🔗",
    title: "On-Chain Verification",
    desc: "Attestation proofs are anchored to the blockchain, creating an immutable audit trail.",
    color: "#10b981",
  },
  {
    icon: "🤖",
    title: "Autonomous AI Agents",
    desc: "Agents have decentralized identities with on-chain reputation and execution history.",
    color: "#f59e0b",
  },
];

const stats = [
  { label: "Secure Enclave", value: "TEE v1.0", icon: "🛡️" },
  { label: "Signature Scheme", value: "Ed25519", icon: "🔑" },
  { label: "Hash Function", value: "SHA-256", icon: "#️⃣" },
  { label: "Smart Contracts", value: "3 Deployed", icon: "📜" },
];

export default function HomePage() {
  return (
    <main style={{ maxWidth: 1280, margin: "0 auto", padding: "4rem 2rem" }}>
      {/* Hero */}
      <div style={{ textAlign: "center", marginBottom: "6rem" }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          padding: "0.4rem 1rem",
          background: "rgba(6,182,212,0.1)",
          border: "1px solid rgba(6,182,212,0.3)",
          borderRadius: 999,
          fontSize: "0.8rem",
          color: "#06b6d4",
          fontWeight: 600,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          marginBottom: "2rem",
        }}>
          <span className="pulse-dot" style={{ width: 6, height: 6, borderRadius: "50%", background: "#06b6d4" }} />
          Hackathon Prototype · NDAI Research Model
        </div>

        <h1 style={{
          fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
          fontWeight: 800,
          lineHeight: 1.1,
          letterSpacing: "-0.03em",
          marginBottom: "1.5rem",
        }}>
          <span className="gradient-text">Verifiable Confidential</span>
          <br />AI Agent Execution
        </h1>

        <p style={{
          fontSize: "1.1rem",
          color: "var(--text-secondary)",
          maxWidth: 600,
          margin: "0 auto 3rem",
          lineHeight: 1.7,
        }}>
          Submit sensitive computations to autonomous AI agents that execute inside trusted enclaves, sign their outputs, and anchor cryptographic proofs on-chain.
        </p>

        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/submit">
            <button className="btn-primary" style={{ fontSize: "1rem", padding: "0.9rem 2.5rem" }}>
              🚀 Submit Task
            </button>
          </Link>
          <Link href="/verifications">
            <button className="btn-ghost" style={{ fontSize: "1rem" }}>
              View Proofs →
            </button>
          </Link>
        </div>
      </div>

      {/* Stats bar */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: 16,
        marginBottom: "5rem",
      }}>
        {stats.map(s => (
          <div key={s.label} className="glass card-hover gradient-border" style={{
            borderRadius: 16, padding: "1.25rem 1.5rem",
            display: "flex", flexDirection: "column", gap: 4,
          }}>
            <span style={{ fontSize: "1.5rem" }}>{s.icon}</span>
            <span style={{ fontWeight: 700, fontSize: "1.1rem" }}>{s.value}</span>
            <span style={{ color: "var(--text-secondary)", fontSize: "0.8rem" }}>{s.label}</span>
          </div>
        ))}
      </div>

      {/* Features */}
      <div style={{ marginBottom: "5rem" }}>
        <h2 style={{ textAlign: "center", fontWeight: 700, fontSize: "1.75rem", marginBottom: "2.5rem" }}>
          How it Works
        </h2>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 24,
        }}>
          {features.map((f, i) => (
            <div key={i} className="glass card-hover" style={{
              borderRadius: 20, padding: "2rem",
              transition: "all 0.25s",
            }}>
              <div style={{
                width: 52, height: 52, borderRadius: 14,
                background: `${f.color}20`,
                border: `1px solid ${f.color}40`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "1.5rem", marginBottom: "1rem",
              }}>{f.icon}</div>
              <h3 style={{ fontWeight: 700, marginBottom: 8 }}>{f.title}</h3>
              <p style={{ color: "var(--text-secondary)", lineHeight: 1.65, fontSize: "0.9rem" }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Flow diagram */}
      <div className="glass gradient-border" style={{ borderRadius: 24, padding: "2.5rem", textAlign: "center" }}>
        <h2 style={{ fontWeight: 700, marginBottom: "2rem" }}>Execution Flow</h2>
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "center",
          gap: 8, flexWrap: "wrap",
        }}>
          {[
            { label: "Encrypt Prompt", icon: "🔐" },
            { label: "→" },
            { label: "TEE Enclave", icon: "🛡️" },
            { label: "→" },
            { label: "AI Inference", icon: "🤖" },
            { label: "→" },
            { label: "Sign Output", icon: "✍️" },
            { label: "→" },
            { label: "Anchor On-Chain", icon: "⛓️" },
          ].map((step, i) =>
            step.icon ? (
              <div key={i} style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 12,
                padding: "0.75rem 1.25rem",
                fontSize: "0.85rem",
                fontWeight: 600,
              }}>
                {step.icon} {step.label}
              </div>
            ) : (
              <span key={i} style={{ color: "var(--text-secondary)", fontWeight: 700 }}>→</span>
            )
          )}
        </div>
      </div>
    </main>
  );
}
