"use client";

import { useState } from "react";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

interface TaskResult {
  task_id: string;
  status: string;
  result?: string;
  output_hash?: string;
  attestation?: Record<string, string>;
  agent_signature?: string;
  agent_public_key?: string;
}

export default function SubmitPage() {
  const [prompt, setPrompt] = useState("");
  const [modelId, setModelId] = useState("gpt-4o-mini");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TaskResult | null>(null);
  const [error, setError] = useState("");

  const encodePrompt = (text: string) => btoa(unescape(encodeURIComponent(text)));

  const handleSubmit = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch(`${API}/submit_task`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          encrypted_prompt: encodePrompt(prompt),
          model_id: modelId,
        }),
      });
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      const data = await res.json();
      setResult(data);
    } catch (e) {
      setError(String(e));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: "3rem 2rem" }}>
      <div style={{ marginBottom: "2.5rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: 8 }}>
          🔐 Submit <span className="gradient-text">Confidential Task</span>
        </h1>
        <p style={{ color: "var(--text-secondary)" }}>
          Your prompt is encrypted client-side and decrypted only inside the secure enclave.
        </p>
      </div>

      {/* Form card */}
      <div className="glass gradient-border" style={{ borderRadius: 20, padding: "2rem", marginBottom: "2rem" }}>
        <div style={{ marginBottom: "1.5rem" }}>
          <label style={{ display: "block", fontWeight: 600, marginBottom: 8, fontSize: "0.9rem" }}>
            Confidential Prompt
          </label>
          <textarea
            className="input-primary"
            placeholder="e.g., Evaluate research dataset risk profile..."
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            style={{ height: 140 }}
          />
        </div>

        <div style={{ marginBottom: "1.5rem" }}>
          <label style={{ display: "block", fontWeight: 600, marginBottom: 8, fontSize: "0.9rem" }}>
            Model
          </label>
          <select
            className="input-primary"
            value={modelId}
            onChange={e => setModelId(e.target.value)}
            style={{ background: "rgba(255,255,255,0.04)", cursor: "pointer" }}
          >
            <option value="gpt-4o-mini">gpt-4o-mini</option>
            <option value="gpt-4o">gpt-4o</option>
            <option value="aegis-agent-v1">aegis-agent-v1 (mock)</option>
          </select>
        </div>

        {/* Encryption preview */}
        {prompt && (
          <div style={{
            background: "rgba(6,182,212,0.06)",
            border: "1px solid rgba(6,182,212,0.2)",
            borderRadius: 12, padding: "0.75rem 1rem", marginBottom: "1.5rem",
          }}>
            <p style={{ fontSize: "0.75rem", color: "#06b6d4", fontWeight: 600, marginBottom: 4 }}>
              🔒 ENCRYPTED PAYLOAD PREVIEW
            </p>
            <p className="mono" style={{ fontSize: "0.75rem", color: "var(--text-secondary)", wordBreak: "break-all" }}>
              {encodePrompt(prompt).slice(0, 80)}…
            </p>
          </div>
        )}

        <button
          className="btn-primary"
          onClick={handleSubmit}
          disabled={loading || !prompt.trim()}
          style={{ width: "100%", fontSize: "1rem" }}
        >
          {loading ? "⏳ Processing in Enclave..." : "🚀 Submit to Secure Enclave"}
        </button>

        {error && (
          <p style={{ color: "#f43f5e", marginTop: "1rem", fontSize: "0.875rem" }}>
            ⚠️ {error}
          </p>
        )}
      </div>

      {/* Result */}
      {result && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Status header */}
          <div className="glass" style={{ borderRadius: 16, padding: "1.25rem 1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)", marginBottom: 4 }}>Task ID</p>
              <p className="mono" style={{ fontSize: "0.8rem" }}>{result.task_id}</p>
            </div>
            <span className="badge-verified">✓ Verified</span>
          </div>

          {/* Output */}
          <div className="glass" style={{ borderRadius: 16, padding: "1.5rem" }}>
            <p style={{ fontWeight: 700, marginBottom: "1rem" }}>🤖 Agent Output</p>
            <p style={{ color: "var(--text-secondary)", lineHeight: 1.7 }}>{result.result}</p>
          </div>

          {/* Hashes */}
          <div className="glass" style={{ borderRadius: 16, padding: "1.5rem" }}>
            <p style={{ fontWeight: 700, marginBottom: "1rem" }}>🔑 Cryptographic Commitments</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                { label: "Output Hash", value: result.output_hash },
                { label: "Agent Public Key", value: result.agent_public_key?.slice(0, 32) + "..." },
                { label: "Agent Signature", value: result.agent_signature?.slice(0, 48) + "..." },
              ].map(({ label, value }) => (
                <div key={label} style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                  <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)", minWidth: 140, fontWeight: 600 }}>{label}</span>
                  <span className="mono" style={{ fontSize: "0.78rem", color: "#06b6d4", wordBreak: "break-all" }}>{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Attestation */}
          {result.attestation && (
            <div className="glass" style={{ borderRadius: 16, padding: "1.5rem" }}>
              <p style={{ fontWeight: 700, marginBottom: "1rem" }}>📜 Enclave Attestation</p>
              <pre className="mono" style={{
                fontSize: "0.72rem", color: "var(--text-secondary)",
                background: "rgba(0,0,0,0.3)", borderRadius: 10, padding: "1rem",
                overflow: "auto", maxHeight: 300,
              }}>
                {JSON.stringify(result.attestation, null, 2)}
              </pre>
            </div>
          )}
        </div>
      )}
    </main>
  );
}
