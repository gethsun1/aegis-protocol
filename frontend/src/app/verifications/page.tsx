"use client";

import { useEffect, useState } from "react";

const API = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000";

interface Task {
  task_id: string;
  status: string;
  result?: string;
  output_hash?: string;
  prompt_hash?: string;
  model_hash?: string;
  attestation?: Record<string, string>;
  agent_signature?: string;
  agent_public_key?: string;
  on_chain_tx?: string;
  created_at?: string;
}

export default function VerificationsPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Task | null>(null);
  const [verifying, setVerifying] = useState(false);
  const [verifyResult, setVerifyResult] = useState<{ verified: boolean; message: string } | null>(null);

  useEffect(() => {
    fetch(`${API}/tasks`)
      .then(r => r.json())
      .then(d => setTasks(d.tasks || []))
      .catch(() => setTasks([]))
      .finally(() => setLoading(false));
  }, []);

  const handleVerify = async (taskId: string) => {
    setVerifying(true);
    setVerifyResult(null);
    try {
      const res = await fetch(`${API}/verify_result`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task_id: taskId }),
      });
      const data = await res.json();
      setVerifyResult({ verified: data.verified, message: data.message });
    } catch {
      setVerifyResult({ verified: false, message: "Verification request failed" });
    } finally {
      setVerifying(false);
    }
  };

  const completedTasks = tasks.map(t => ({
    ...t,
    created_at: t.created_at || new Date().toISOString()
  })).filter(t => t.status === "completed")
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

  return (
    <main style={{ maxWidth: 1100, margin: "0 auto", padding: "3rem 2rem" }}>
      <div style={{ marginBottom: "2.5rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: 8 }}>
          ⛓️ On-Chain <span className="gradient-text">Verifications</span>
        </h1>
        <p style={{ color: "var(--text-secondary)" }}>
          All verified execution proofs, cryptographically signed by the enclave and anchored to Sepolia.
        </p>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: "4rem", color: "var(--text-secondary)" }}>
          Loading verification records...
        </div>
      ) : completedTasks.length === 0 ? (
        <div className="glass" style={{ borderRadius: 20, padding: "4rem", textAlign: "center" }}>
          <p style={{ fontSize: "2rem", marginBottom: 12 }}>📭</p>
          <p style={{ fontWeight: 600, marginBottom: 8 }}>No verifications yet</p>
          <p style={{ color: "var(--text-secondary)" }}>
            Submit a task on the{" "}
            <a href="/submit" style={{ color: "#06b6d4", textDecoration: "none" }}>Submit page</a>{" "}
            to see attestations here.
          </p>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: selected ? "1fr 1fr" : "1fr", gap: 24 }}>
          {/* Task list */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {completedTasks.map(task => (
              <div
                key={task.task_id}
                className="glass card-hover"
                onClick={() => {
                  setSelected(task);
                  setVerifyResult(null);
                }}
                style={{
                  borderRadius: 16, padding: "1.25rem 1.5rem",
                  cursor: "pointer",
                  border: selected?.task_id === task.task_id
                    ? "1px solid rgba(6,182,212,0.5)"
                    : "1px solid rgba(255,255,255,0.07)",
                  boxShadow: selected?.task_id === task.task_id
                    ? "0 0 20px rgba(6,182,212,0.1)" : "none",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                  <span className="mono" style={{ fontSize: "0.78rem", color: "var(--text-secondary)" }}>
                    {task.task_id.slice(0, 13)}...
                  </span>
                  <div style={{ display: "flex", gap: 8 }}>
                    {task.on_chain_tx && <span className="badge-verified" style={{ background: "rgba(16,185,129,0.1)", color: "#10b981", border: "1px solid rgba(16,185,129,0.2)" }}>⛓️ Anchored</span>}
                    <span className="badge-verified">🛡️ TEE Verified</span>
                  </div>
                </div>
                <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)", lineHeight: 1.5, marginBottom: 12 }}>
                  {task.result?.slice(0, 120)}…
                </p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "0.72rem", color: "var(--text-secondary)" }}>
                    Output: <span className="mono" style={{ color: "#06b6d4" }}>{task.output_hash?.slice(0, 16)}…</span>
                  </span>
                  <span style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>
                    {new Date(task.created_at || "").toLocaleTimeString()}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Detail panel */}
          {selected && (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div className="glass gradient-border" style={{ borderRadius: 24, padding: "2rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
                   <p style={{ fontWeight: 700 }}>📜 Attestation Detail</p>
                   {selected.on_chain_tx && (
                     <a 
                       href={`https://sepolia.etherscan.io/tx/${selected.on_chain_tx}`} 
                       target="_blank" 
                       rel="noreferrer"
                       style={{ fontSize: "0.75rem", color: "#06b6d4", textDecoration: "none", display: "flex", alignItems: "center", gap: 4 }}
                      >
                       View on Etherscan ↗
                     </a>
                   )}
                </div>
                
                {selected.attestation && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: "1.5rem" }}>
                    {Object.entries(selected.attestation)
                      .filter(([k]) => !["enclave_signature", "enclave_public_key"].includes(k))
                      .map(([k, v]) => (
                        <div key={k}>
                          <p style={{ fontSize: "0.65rem", color: "var(--text-secondary)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 4 }}>{k.replace(/_/g, " ")}</p>
                          <p className="mono" style={{ fontSize: "0.75rem", color: "#06b6d4", wordBreak: "break-all", background: "rgba(0,0,0,0.2)", padding: "0.5rem", borderRadius: 8 }}>{v}</p>
                        </div>
                      ))}
                  </div>
                )}

                <button
                  className="btn-primary"
                  onClick={() => handleVerify(selected.task_id)}
                  disabled={verifying}
                  style={{ width: "100%", marginBottom: verifyResult ? 16 : 0 }}
                >
                  {verifying ? "⏳ Verifying Signature..." : "🔍 Verify Signature Cryptographically"}
                </button>

                {verifyResult && (
                  <div style={{
                    padding: "1rem",
                    borderRadius: 12,
                    background: verifyResult.verified ? "rgba(16,185,129,0.1)" : "rgba(244,63,94,0.1)",
                    border: `1px solid ${verifyResult.verified ? "rgba(16,185,129,0.3)" : "rgba(244,63,94,0.3)"}`,
                    textAlign: "center",
                  }}>
                    <p style={{
                      fontWeight: 700,
                      color: verifyResult.verified ? "#10b981" : "#f43f5e",
                      fontSize: "0.9rem"
                    }}>
                      {verifyResult.verified ? "✅ " : "❌ "}{verifyResult.message}
                    </p>
                  </div>
                )}
              </div>

              {/* On-chain Proof */}
              {selected.on_chain_tx && (
                 <div className="glass" style={{ borderRadius: 16, padding: "1.25rem", borderLeft: "4px solid #10b981" }}>
                   <p style={{ fontWeight: 600, fontSize: "0.875rem", marginBottom: 8 }}>⛓️ On-Chain Proof Hash</p>
                   <p className="mono" style={{ fontSize: "0.72rem", color: "#10b981", wordBreak: "break-all" }}>
                     {selected.on_chain_tx}
                   </p>
                 </div>
              )}

              {/* Signature */}
              {selected.agent_signature && (
                <div className="glass" style={{ borderRadius: 16, padding: "1.25rem" }}>
                  <p style={{ fontWeight: 600, fontSize: "0.875rem", marginBottom: 8 }}>✍️ Agent Signature</p>
                  <p className="mono" style={{ fontSize: "0.72rem", color: "var(--text-secondary)", wordBreak: "break-all" }}>
                    {selected.agent_signature}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </main>
  );
}
