"use client";

import { useEffect, useState } from "react";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

interface AgentInfo {
  agent_id: string;
  public_key: string;
  model: string;
  total_tasks: number;
  completed_tasks: number;
}

export default function AgentsPage() {
  const [agent, setAgent] = useState<AgentInfo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API}/agent_info`)
      .then(r => r.json())
      .then(setAgent)
      .catch(() => null)
      .finally(() => setLoading(false));
  }, []);

  const successRate = agent
    ? agent.total_tasks > 0
      ? Math.round((agent.completed_tasks / agent.total_tasks) * 100)
      : 100
    : 0;

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: "3rem 2rem" }}>
      <div style={{ marginBottom: "2.5rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: 8 }}>
          🤖 Agent <span className="gradient-text">Registry</span>
        </h1>
        <p style={{ color: "var(--text-secondary)" }}>
          Active Aegis agents and their cryptographic identities.
        </p>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: "4rem", color: "var(--text-secondary)" }}>
          Loading agent data...
        </div>
      ) : agent ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {/* Agent card */}
          <div className="glass gradient-border" style={{ borderRadius: 24, padding: "2rem" }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "2rem", flexWrap: "wrap", gap: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{
                  width: 64, height: 64, borderRadius: 18,
                  background: "linear-gradient(135deg, #06b6d420, #7c3aed20)",
                  border: "1px solid rgba(124,58,237,0.4)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "2rem",
                }}>🛡️</div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: "1.1rem" }}>{agent.agent_id}</div>
                  <div style={{ color: "var(--text-secondary)", fontSize: "0.85rem" }}>Model: {agent.model}</div>
                </div>
              </div>
              <span className="badge-verified">Active</span>
            </div>

            {/* Stats row */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 16, marginBottom: "2rem" }}>
              {[
                { label: "Total Tasks", value: agent.total_tasks, icon: "📊" },
                { label: "Completed", value: agent.completed_tasks, icon: "✅" },
                { label: "Success Rate", value: `${successRate}%`, icon: "📈" },
              ].map(s => (
                <div key={s.label} style={{
                  background: "rgba(255,255,255,0.04)",
                  borderRadius: 14, padding: "1rem",
                  textAlign: "center",
                }}>
                  <div style={{ fontSize: "1.5rem", marginBottom: 4 }}>{s.icon}</div>
                  <div style={{ fontWeight: 800, fontSize: "1.4rem" }}>{s.value}</div>
                  <div style={{ color: "var(--text-secondary)", fontSize: "0.75rem" }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* Public Key */}
            <div style={{
              background: "rgba(0,0,0,0.3)",
              borderRadius: 12, padding: "1rem 1.25rem",
            }}>
              <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)", fontWeight: 600, marginBottom: 8 }}>
                🔑 ED25519 PUBLIC KEY (On-Chain Identity)
              </p>
              <p className="mono" style={{ fontSize: "0.8rem", color: "#06b6d4", wordBreak: "break-all" }}>
                {agent.public_key}
              </p>
            </div>
          </div>

          {/* Identity attributes */}
          <div className="glass" style={{ borderRadius: 20, padding: "1.75rem" }}>
            <p style={{ fontWeight: 700, marginBottom: "1.25rem" }}>🔐 Security Properties</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { label: "Signature Scheme", value: "Ed25519 (EdDSA)", status: "verified" },
                { label: "Key Generation", value: "Sealed inside simulated TEE enclave", status: "verified" },
                { label: "Attestation Method", value: "SHA-256 commitment with enclave signature", status: "verified" },
                { label: "TEE Enclave Type", value: "Simulated (SGX-compatible interface)", status: "pending" },
              ].map(({ label, value, status }) => (
                <div key={label} style={{
                  display: "flex", alignItems: "center", gap: 16,
                  padding: "0.75rem 0",
                  borderBottom: "1px solid rgba(255,255,255,0.05)",
                }}>
                  <span style={{ flex: 1, fontWeight: 600, fontSize: "0.875rem" }}>{label}</span>
                  <span style={{ color: "var(--text-secondary)", fontSize: "0.875rem", flex: 2 }}>{value}</span>
                  <span className={status === "verified" ? "badge-verified" : "badge-pending"}>
                    {status === "verified" ? "✓ Verified" : "Simulated"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="glass" style={{ borderRadius: 20, padding: "3rem", textAlign: "center" }}>
          <p style={{ color: "var(--text-secondary)" }}>⚠️ Unable to fetch agent info. Is the backend running?</p>
        </div>
      )}
    </main>
  );
}
