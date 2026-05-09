import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ─── THEME & CONFIG ───────────────────────────────────────────────────────────
const COLORS = {
  dark: {
    bg: "#0a0f1e",
    surface: "#111827",
    card: "#1a2235",
    border: "#1e2d45",
    accent: "#3b82f6",
    accent2: "#06b6d4",
    gold: "#f59e0b",
    success: "#10b981",
    warning: "#f59e0b",
    danger: "#ef4444",
    text: "#f1f5f9",
    muted: "#64748b",
    glass: "rgba(26,34,53,0.7)",
  },
  light: {
    bg: "#f0f4ff",
    surface: "#ffffff",
    card: "#ffffff",
    border: "#e2e8f0",
    accent: "#2563eb",
    accent2: "#0891b2",
    gold: "#d97706",
    success: "#059669",
    warning: "#d97706",
    danger: "#dc2626",
    text: "#0f172a",
    muted: "#94a3b8",
    glass: "rgba(255,255,255,0.8)",
  },
};

// ─── MOCK DATA ────────────────────────────────────────────────────────────────
const MOCK_USERS = [
  { id: 1, name: "Alex Morgan", role: "Admin", email: "admin@garage.com", password: "admin123", avatar: "AM" },
  { id: 2, name: "Sam Rivera", role: "Engineer", email: "engineer@garage.com", password: "eng123", avatar: "SR" },
  { id: 3, name: "Jordan Lee", role: "Technician", email: "tech@garage.com", password: "tech123", avatar: "JL" },
  { id: 4, name: "Chris Taylor", role: "Customer", email: "customer@garage.com", password: "cust123", avatar: "CT" },
];

const WORKFLOW_STAGES = ["Waiting", "Inspection", "Repairing", "Washing", "Ready", "Delivered"];

const MOCK_CARS = [];

const MOCK_CUSTOMERS = [];

const MOCK_INVENTORY = [];

const MOCK_BOOKINGS = [];

const MOCK_NOTIFICATIONS = [];

// ─── ICONS ─────────────────────────────────────────────────────────────────────
const Icon = ({ name, size = 20, className = "" }) => {
  const icons = {
    car: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}><path d="M5 17H3a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h2M19 17h2a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"/><rect x="5" y="9" width="14" height="10" rx="2"/><path d="M7 9L9 4h6l2 5"/><circle cx="7.5" cy="16.5" r="1.5"/><circle cx="16.5" cy="16.5" r="1.5"/></svg>,
    dashboard: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>,
    users: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    box: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></svg>,
    chart: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/></svg>,
    settings: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
    bell: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>,
    sun: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>,
    moon: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>,
    logout: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>,
    wrench: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>,
    plus: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    search: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
    check: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}><polyline points="20 6 9 17 4 12"/></svg>,
    x: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
    edit: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
    trash: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>,
    chevronRight: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}><polyline points="9 18 15 12 9 6"/></svg>,
    ai: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}><path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v1a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-1H1a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a7 7 0 0 1 7-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 0 1 2-2zM7.5 13A2.5 2.5 0 0 0 5 15.5 2.5 2.5 0 0 0 7.5 18 2.5 2.5 0 0 0 10 15.5 2.5 2.5 0 0 0 7.5 13zm9 0A2.5 2.5 0 0 0 14 15.5a2.5 2.5 0 0 0 2.5 2.5 2.5 2.5 0 0 0 2.5-2.5 2.5 2.5 0 0 0-2.5-2.5z"/></svg>,
    file: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>,
    calendar: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
    menu: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
    download: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
    send: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
    image: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>,
    trending: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
    dollar: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
    arrow_left: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>,
  };
  return icons[name] || null;
};

// ─── STATUS BADGE ─────────────────────────────────────────────────────────────
const StatusBadge = ({ status, theme }) => {
  const c = COLORS[theme];
  const configs = {
    Waiting: { bg: "#1e293b", color: "#94a3b8", border: "#334155" },
    Inspection: { bg: "#1e3a5f", color: "#60a5fa", border: "#2563eb" },
    Repairing: { bg: "#451a03", color: "#fb923c", border: "#ea580c" },
    Washing: { bg: "#0c4a6e", color: "#38bdf8", border: "#0284c7" },
    Ready: { bg: "#14532d", color: "#4ade80", border: "#16a34a" },
    Delivered: { bg: "#2e1065", color: "#c084fc", border: "#9333ea" },
    Confirmed: { bg: "#14532d", color: "#4ade80", border: "#16a34a" },
    Pending: { bg: "#451a03", color: "#fb923c", border: "#ea580c" },
    VIP: { bg: "#451a03", color: "#fbbf24", border: "#d97706" },
    Regular: { bg: "#1e293b", color: "#94a3b8", border: "#475569" },
  };
  const cfg = configs[status] || configs.Regular;
  return (
    <span style={{ background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}`, padding: "2px 10px", borderRadius: 999, fontSize: 12, fontWeight: 600, letterSpacing: "0.03em" }}>
      {status}
    </span>
  );
};

// ─── WORKFLOW PROGRESS ────────────────────────────────────────────────────────
const WorkflowProgress = ({ status, theme }) => {
  const c = COLORS[theme];
  const idx = WORKFLOW_STAGES.indexOf(status);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 0, flexWrap: "nowrap", overflowX: "auto" }}>
      {WORKFLOW_STAGES.map((stage, i) => (
        <div key={stage} style={{ display: "flex", alignItems: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
            <div style={{
              width: 28, height: 28, borderRadius: "50%",
              background: i < idx ? c.success : i === idx ? c.accent : c.border,
              border: `2px solid ${i <= idx ? (i === idx ? c.accent : c.success) : c.border}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "all 0.3s",
            }}>
              {i < idx ? <Icon name="check" size={12} /> : <span style={{ color: i <= idx ? "#fff" : c.muted, fontSize: 10, fontWeight: 700 }}>{i + 1}</span>}
            </div>
            <span style={{ fontSize: 9, color: i <= idx ? c.text : c.muted, fontWeight: i === idx ? 700 : 400, whiteSpace: "nowrap" }}>{stage}</span>
          </div>
          {i < WORKFLOW_STAGES.length - 1 && (
            <div style={{ width: 24, height: 2, background: i < idx ? c.success : c.border, margin: "0 2px", marginBottom: 16, flexShrink: 0 }} />
          )}
        </div>
      ))}
    </div>
  );
};

// ─── STAT CARD ────────────────────────────────────────────────────────────────
const StatCard = ({ icon, label, value, change, color, theme }) => {
  const c = COLORS[theme];
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
      style={{ background: c.card, border: `1px solid ${c.border}`, borderRadius: 16, padding: "20px 24px", position: "relative", overflow: "hidden" }}
    >
      <div style={{ position: "absolute", top: 0, right: 0, width: 120, height: 120, borderRadius: "50%", background: `${color}15`, transform: "translate(30px,-30px)" }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <p style={{ color: c.muted, fontSize: 13, fontWeight: 500, margin: 0 }}>{label}</p>
          <p style={{ color: c.text, fontSize: 28, fontWeight: 800, margin: "6px 0 4px", letterSpacing: "-0.02em" }}>{value}</p>
          {change && <p style={{ color: change > 0 ? c.success : c.danger, fontSize: 12, fontWeight: 600, margin: 0 }}>{change > 0 ? "↑" : "↓"} {Math.abs(change)}% vs last month</p>}
        </div>
        <div style={{ background: `${color}20`, padding: 12, borderRadius: 12, color }}>
          <Icon name={icon} size={22} />
        </div>
      </div>
    </motion.div>
  );
};

// ─── MINI CHART ───────────────────────────────────────────────────────────────
const MiniChart = ({ data, color, height = 60 }) => {
  const max = Math.max(...data);
  const points = data.map((v, i) => `${(i / (data.length - 1)) * 200},${height - (v / max) * height}`).join(" ");
  return (
    <svg width="100%" height={height} viewBox={`0 0 200 ${height}`} preserveAspectRatio="none">
      <defs>
        <linearGradient id={`grad-${color.replace("#","")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3"/>
          <stop offset="100%" stopColor={color} stopOpacity="0"/>
        </linearGradient>
      </defs>
      <polyline fill="none" stroke={color} strokeWidth="2" points={points} />
      <polygon fill={`url(#grad-${color.replace("#","")})`} points={`0,${height} ${points} 200,${height}`} />
    </svg>
  );
};

// ─── AI DIAGNOSIS MODAL ────────────────────────────────────────────────────────
const AIDiagnosisModal = ({ theme, onClose }) => {
  const c = COLORS[theme];
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hello! I'm your AI Car Diagnosis Assistant. Describe the symptoms your vehicle is experiencing, and I'll help identify potential issues and recommend services." }
  ]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  useEffect(scrollToBottom, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = input;
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userMsg }]);
    setLoading(true);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: "You are an expert automotive AI diagnosis assistant for a professional garage and car service center called Smart Garage ERP. Help diagnose car issues based on symptoms described by customers or technicians. Provide clear, professional, and actionable responses. Format your responses with sections like 'Possible Causes:', 'Recommended Actions:', and 'Urgency Level:' when appropriate. Be concise but thorough.",
          messages: [...messages, { role: "user", content: userMsg }].map(m => ({ role: m.role, content: m.content }))
        })
      });
      const data = await res.json();
      const reply = data.content?.[0]?.text || "I'm sorry, I couldn't process that request.";
      setMessages(prev => [...prev, { role: "assistant", content: reply }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: "assistant", content: "Connection error. Please check your API key configuration." }]);
    }
    setLoading(false);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }}
        style={{ width: "100%", maxWidth: 640, background: c.surface, borderRadius: 20, border: `1px solid ${c.border}`, overflow: "hidden", display: "flex", flexDirection: "column", height: "80vh" }}
      >
        <div style={{ padding: "20px 24px", borderBottom: `1px solid ${c.border}`, display: "flex", alignItems: "center", gap: 12, background: `linear-gradient(135deg, ${c.accent}20, ${c.accent2}20)` }}>
          <div style={{ background: `linear-gradient(135deg, ${c.accent}, ${c.accent2})`, padding: 10, borderRadius: 12, color: "#fff" }}>
            <Icon name="ai" size={20} />
          </div>
          <div>
            <h3 style={{ margin: 0, color: c.text, fontSize: 16, fontWeight: 700 }}>AI Car Diagnosis Assistant</h3>
            <p style={{ margin: 0, color: c.success, fontSize: 12, fontWeight: 500 }}>● Online — Powered by Claude AI</p>
          </div>
          <button onClick={onClose} style={{ marginLeft: "auto", background: "none", border: "none", color: c.muted, cursor: "pointer", padding: 4 }}>
            <Icon name="x" size={20} />
          </button>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: 20, display: "flex", flexDirection: "column", gap: 12 }}>
          {messages.map((msg, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              style={{ display: "flex", justifyContent: msg.role === "user" ? "flex-end" : "flex-start" }}
            >
              <div style={{
                maxWidth: "80%", padding: "12px 16px", borderRadius: msg.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                background: msg.role === "user" ? `linear-gradient(135deg, ${c.accent}, ${c.accent2})` : c.card,
                color: msg.role === "user" ? "#fff" : c.text,
                border: msg.role === "user" ? "none" : `1px solid ${c.border}`,
                fontSize: 14, lineHeight: 1.6, whiteSpace: "pre-wrap"
              }}>
                {msg.content}
              </div>
            </motion.div>
          ))}
          {loading && (
            <div style={{ display: "flex", gap: 6, padding: "12px 16px" }}>
              {[0,1,2].map(i => <motion.div key={i} animate={{ y: [0,-6,0] }} transition={{ duration: 0.6, delay: i*0.1, repeat: Infinity }} style={{ width: 8, height: 8, borderRadius: "50%", background: c.accent }} />)}
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        <div style={{ padding: 16, borderTop: `1px solid ${c.border}`, display: "flex", gap: 10 }}>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && !e.shiftKey && sendMessage()}
            placeholder="Describe symptoms... (e.g., 'Engine makes clicking noise when starting')"
            style={{ flex: 1, background: c.card, border: `1px solid ${c.border}`, borderRadius: 12, padding: "12px 16px", color: c.text, fontSize: 14, outline: "none" }}
          />
          <button onClick={sendMessage} disabled={!input.trim() || loading}
            style={{ background: `linear-gradient(135deg, ${c.accent}, ${c.accent2})`, border: "none", borderRadius: 12, padding: "12px 16px", color: "#fff", cursor: "pointer", opacity: !input.trim() || loading ? 0.5 : 1 }}>
            <Icon name="send" size={18} />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

// ─── INVOICE MODAL ────────────────────────────────────────────────────────────
const InvoiceModal = ({ car, customer, theme, onClose }) => {
  const c = COLORS[theme];
  const services = [
    { name: "Labor - Engine Diagnostic", qty: 2, rate: 85, total: 170 },
    { name: "Oil Change & Filter", qty: 1, rate: 45, total: 45 },
    { name: "Brake Pad Replacement (Front)", qty: 1, rate: 120, total: 120 },
    { name: "Air Filter Replacement", qty: 1, rate: 35, total: 35 },
  ];
  const parts = [
    { name: "Brake Pads Set", qty: 1, rate: 65, total: 65 },
    { name: "Engine Oil 5W-30 (5qt)", qty: 1, rate: 35, total: 35 },
    { name: "Oil Filter", qty: 1, rate: 12, total: 12 },
    { name: "Air Filter", qty: 1, rate: 22, total: 22 },
  ];
  const subtotal = [...services, ...parts].reduce((s, i) => s + i.total, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 16, overflowY: "auto" }}
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }}
        style={{ width: "100%", maxWidth: 680, background: c.surface, borderRadius: 20, border: `1px solid ${c.border}`, overflow: "hidden" }}
      >
        <div style={{ padding: "24px 32px", background: `linear-gradient(135deg, ${c.accent}20, ${c.accent2}10)`, borderBottom: `1px solid ${c.border}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <h2 style={{ margin: 0, color: c.text, fontSize: 22, fontWeight: 800, letterSpacing: "-0.02em" }}>⚙ Smart Garage ERP</h2>
              <p style={{ margin: "4px 0 0", color: c.muted, fontSize: 13 }}>123 Mechanic Blvd, Austin TX 78701 | (555) 999-0000</p>
            </div>
            <div style={{ textAlign: "right" }}>
              <p style={{ margin: 0, color: c.accent, fontSize: 18, fontWeight: 800 }}>INVOICE</p>
              <p style={{ margin: "4px 0 0", color: c.muted, fontSize: 13 }}>#INV-{String(Math.floor(Math.random()*9000)+1000)}</p>
              <p style={{ margin: "2px 0 0", color: c.muted, fontSize: 12 }}>{new Date().toLocaleDateString()}</p>
            </div>
          </div>
        </div>
        <div style={{ padding: "24px 32px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 24 }}>
            <div style={{ background: c.card, borderRadius: 12, padding: 16, border: `1px solid ${c.border}` }}>
              <p style={{ margin: "0 0 8px", color: c.muted, fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em" }}>Bill To</p>
              <p style={{ margin: 0, color: c.text, fontWeight: 700 }}>{customer?.name || "Emma Wilson"}</p>
              <p style={{ margin: "4px 0 0", color: c.muted, fontSize: 13 }}>{customer?.email || "emma@email.com"}</p>
              <p style={{ margin: "2px 0 0", color: c.muted, fontSize: 13 }}>{customer?.phone || "+1 555-0101"}</p>
            </div>
            <div style={{ background: c.card, borderRadius: 12, padding: 16, border: `1px solid ${c.border}` }}>
              <p style={{ margin: "0 0 8px", color: c.muted, fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em" }}>Vehicle</p>
              <p style={{ margin: 0, color: c.text, fontWeight: 700 }}>{car?.make} {car?.model} ({car?.year})</p>
              <p style={{ margin: "4px 0 0", color: c.muted, fontSize: 13 }}>Plate: {car?.plate}</p>
              <p style={{ margin: "2px 0 0", color: c.muted, fontSize: 13 }}>Mileage: {car?.mileage?.toLocaleString()} mi</p>
            </div>
          </div>
          <p style={{ margin: "0 0 8px", color: c.muted, fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em" }}>Services Performed</p>
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 16 }}>
            <thead>
              <tr style={{ borderBottom: `2px solid ${c.border}` }}>
                {["Description", "Qty", "Rate", "Amount"].map(h => (
                  <th key={h} style={{ padding: "8px 0", textAlign: h === "Description" ? "left" : "right", color: c.muted, fontSize: 12, fontWeight: 600 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {services.map((s, i) => (
                <tr key={i} style={{ borderBottom: `1px solid ${c.border}` }}>
                  <td style={{ padding: "10px 0", color: c.text, fontSize: 13 }}>{s.name}</td>
                  <td style={{ padding: "10px 0", color: c.muted, fontSize: 13, textAlign: "right" }}>{s.qty}</td>
                  <td style={{ padding: "10px 0", color: c.muted, fontSize: 13, textAlign: "right" }}>${s.rate}</td>
                  <td style={{ padding: "10px 0", color: c.text, fontSize: 13, textAlign: "right", fontWeight: 600 }}>${s.total}</td>
                </tr>
              ))}
              {parts.map((p, i) => (
                <tr key={i} style={{ borderBottom: `1px solid ${c.border}` }}>
                  <td style={{ padding: "10px 0", color: c.text, fontSize: 13 }}>Part: {p.name}</td>
                  <td style={{ padding: "10px 0", color: c.muted, fontSize: 13, textAlign: "right" }}>{p.qty}</td>
                  <td style={{ padding: "10px 0", color: c.muted, fontSize: 13, textAlign: "right" }}>${p.rate}</td>
                  <td style={{ padding: "10px 0", color: c.text, fontSize: 13, textAlign: "right", fontWeight: 600 }}>${p.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <div style={{ minWidth: 220 }}>
              {[["Subtotal", `$${subtotal.toFixed(2)}`], ["Tax (8%)", `$${tax.toFixed(2)}`]].map(([l, v]) => (
                <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: `1px solid ${c.border}` }}>
                  <span style={{ color: c.muted, fontSize: 13 }}>{l}</span>
                  <span style={{ color: c.text, fontSize: 13, fontWeight: 600 }}>{v}</span>
                </div>
              ))}
              <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 16px", marginTop: 8, background: `linear-gradient(135deg, ${c.accent}20, ${c.accent2}20)`, borderRadius: 10 }}>
                <span style={{ color: c.text, fontWeight: 800, fontSize: 16 }}>TOTAL</span>
                <span style={{ color: c.accent, fontWeight: 800, fontSize: 20 }}>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
        <div style={{ padding: "16px 32px", borderTop: `1px solid ${c.border}`, display: "flex", gap: 12, justifyContent: "flex-end" }}>
          <button onClick={onClose} style={{ padding: "10px 20px", background: c.card, border: `1px solid ${c.border}`, borderRadius: 10, color: c.muted, cursor: "pointer", fontWeight: 600, fontSize: 14 }}>Close</button>
          <button onClick={() => alert("PDF export initiated! (Requires backend integration in production)")}
            style={{ padding: "10px 20px", background: `linear-gradient(135deg, ${c.accent}, ${c.accent2})`, border: "none", borderRadius: 10, color: "#fff", cursor: "pointer", fontWeight: 600, fontSize: 14, display: "flex", alignItems: "center", gap: 8 }}>
            <Icon name="download" size={16} /> Export PDF
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

// ─── LANDING PAGE ─────────────────────────────────────────────────────────────
const LandingPage = ({ onLogin, theme, toggleTheme }) => {
  const c = COLORS[theme];
  const features = [
    { icon: "car", title: "Fleet Management", desc: "Track every vehicle with real-time status updates and complete service history." },
    { icon: "wrench", title: "Repair Workflow", desc: "6-stage workflow from Waiting to Delivered with live tracking and notifications." },
    { icon: "ai", title: "AI Diagnosis", desc: "Claude AI-powered car issue diagnosis assistant for instant troubleshooting." },
    { icon: "chart", title: "Analytics Dashboard", desc: "Revenue trends, technician performance, and operational KPIs at a glance." },
    { icon: "file", title: "Invoice Generation", desc: "Professional PDF invoices with parts, labor, tax calculations, and branding." },
    { icon: "box", title: "Inventory Control", desc: "Real-time parts inventory with low-stock alerts and supplier management." },
  ];

  return (
    <div style={{ minHeight: "100vh", background: c.bg, color: c.text, fontFamily: "'DM Sans', 'Segoe UI', sans-serif" }}>
      <nav style={{ padding: "20px 48px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: `1px solid ${c.border}`, backdropFilter: "blur(10px)", position: "sticky", top: 0, zIndex: 100, background: `${c.surface}e0` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 36, height: 36, background: `linear-gradient(135deg, ${c.accent}, ${c.accent2})`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name="wrench" size={18} />
          </div>
          <span style={{ fontWeight: 800, fontSize: 18, letterSpacing: "-0.02em" }}>Smart Garage <span style={{ color: c.accent }}>ERP</span></span>
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <button onClick={toggleTheme} style={{ background: c.card, border: `1px solid ${c.border}`, borderRadius: 10, padding: "8px 12px", color: c.muted, cursor: "pointer" }}>
            <Icon name={theme === "dark" ? "sun" : "moon"} size={16} />
          </button>
          <button onClick={onLogin} style={{ background: `linear-gradient(135deg, ${c.accent}, ${c.accent2})`, border: "none", borderRadius: 10, padding: "10px 24px", color: "#fff", cursor: "pointer", fontWeight: 700, fontSize: 14 }}>
            Launch App
          </button>
        </div>
      </nav>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 24px 40px" }}>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} style={{ textAlign: "center", marginBottom: 80 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: `${c.accent}15`, border: `1px solid ${c.accent}30`, borderRadius: 999, padding: "6px 16px", marginBottom: 24 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: c.success }} />
            <span style={{ color: c.accent, fontSize: 13, fontWeight: 600 }}>Production-Ready ERP Platform</span>
          </div>
          <h1 style={{ fontSize: "clamp(36px, 6vw, 72px)", fontWeight: 900, lineHeight: 1.1, letterSpacing: "-0.04em", margin: "0 0 24px" }}>
            The Modern<br />
            <span style={{ background: `linear-gradient(135deg, ${c.accent}, ${c.accent2})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Garage Management
            </span><br />
            Platform
          </h1>
          <p style={{ fontSize: 18, color: c.muted, maxWidth: 560, margin: "0 auto 40px", lineHeight: 1.7 }}>
            Streamline every aspect of your car service center — from booking to delivery — with AI-powered diagnostics, real-time tracking, and comprehensive analytics.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={onLogin}
              style={{ background: `linear-gradient(135deg, ${c.accent}, ${c.accent2})`, border: "none", borderRadius: 14, padding: "16px 36px", color: "#fff", cursor: "pointer", fontWeight: 700, fontSize: 16 }}>
              Get Started Free →
            </button>
            <button style={{ background: c.card, border: `1px solid ${c.border}`, borderRadius: 14, padding: "16px 28px", color: c.text, cursor: "pointer", fontWeight: 600, fontSize: 15 }}>
              View Demo
            </button>
          </div>
        </motion.div>

        {/* Dashboard Preview */}
        <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
          style={{ background: c.card, borderRadius: 20, border: `1px solid ${c.border}`, padding: 24, marginBottom: 80, overflow: "hidden", position: "relative" }}>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${c.accent}, ${c.accent2})` }} />
          <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
            {["#ef4444","#f59e0b","#22c55e"].map(col => <div key={col} style={{ width: 10, height: 10, borderRadius: "50%", background: col }} />)}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 16 }}>
            {[["Active Cars", "47", c.accent], ["Revenue", "$28.4K", c.success], ["Customers", "182", c.accent2], ["Pending", "12", c.warning]].map(([l, v, col]) => (
              <div key={l} style={{ background: c.surface, borderRadius: 12, padding: 14, border: `1px solid ${c.border}` }}>
                <p style={{ margin: "0 0 4px", color: c.muted, fontSize: 11 }}>{l}</p>
                <p style={{ margin: 0, color: col, fontSize: 20, fontWeight: 800 }}>{v}</p>
              </div>
            ))}
          </div>
          <div style={{ background: c.surface, borderRadius: 12, padding: 16, border: `1px solid ${c.border}` }}>
            <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
              {WORKFLOW_STAGES.slice(0, 5).map((s, i) => (
                <div key={s} style={{ flex: 1, height: 6, borderRadius: 3, background: i < 3 ? c.accent : c.border }} />
              ))}
            </div>
            <p style={{ margin: 0, color: c.muted, fontSize: 12 }}>Live workflow tracking across all active vehicles</p>
          </div>
        </motion.div>

        {/* Features */}
        <div style={{ marginBottom: 80 }}>
          <h2 style={{ textAlign: "center", fontSize: 36, fontWeight: 800, marginBottom: 48, letterSpacing: "-0.03em" }}>Everything you need to run a <span style={{ color: c.accent }}>world-class garage</span></h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
            {features.map((f, i) => (
              <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                style={{ background: c.card, borderRadius: 16, padding: 24, border: `1px solid ${c.border}`, transition: "all 0.3s" }}>
                <div style={{ width: 44, height: 44, background: `${c.accent}20`, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", color: c.accent, marginBottom: 14 }}>
                  <Icon name={f.icon} size={20} />
                </div>
                <h3 style={{ margin: "0 0 8px", fontSize: 16, fontWeight: 700 }}>{f.title}</h3>
                <p style={{ margin: 0, color: c.muted, fontSize: 14, lineHeight: 1.6 }}>{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div style={{ textAlign: "center", padding: "40px 0", borderTop: `1px solid ${c.border}` }}>
          <p style={{ color: c.muted, fontSize: 14 }}>© 2025 Smart Garage ERP · Built with Next.js, Tailwind, Node.js, Prisma & PostgreSQL</p>
        </div>
      </div>
    </div>
  );
};

// ─── LOGIN PAGE ───────────────────────────────────────────────────────────────
const LoginPage = ({ onLogin, onBack, theme }) => {
  const c = COLORS[theme];
  const [email, setEmail] = useState("admin@garage.com");
  const [password, setPassword] = useState("admin123");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    setError("");
    setTimeout(() => {
      const user = MOCK_USERS.find(u => u.email === email && u.password === password);
      if (user) onLogin(user);
      else { setError("Invalid credentials. Try: admin@garage.com / admin123"); }
      setLoading(false);
    }, 800);
  };

  const demoAccounts = [
    { label: "Admin", email: "admin@garage.com", pass: "admin123", color: c.accent },
    { label: "Engineer", email: "engineer@garage.com", pass: "eng123", color: c.accent2 },
    { label: "Technician", email: "tech@garage.com", pass: "tech123", color: c.success },
    { label: "Customer", email: "customer@garage.com", pass: "cust123", color: c.warning },
  ];

  return (
    <div style={{ minHeight: "100vh", background: c.bg, display: "flex", alignItems: "center", justifyContent: "center", padding: 24, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "20%", left: "10%", width: 300, height: 300, borderRadius: "50%", background: `${c.accent}08`, filter: "blur(80px)" }} />
      <div style={{ position: "absolute", bottom: "20%", right: "10%", width: 200, height: 200, borderRadius: "50%", background: `${c.accent2}10`, filter: "blur(60px)" }} />
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} style={{ width: "100%", maxWidth: 440 }}>
        <button onClick={onBack} style={{ background: "none", border: "none", color: c.muted, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, marginBottom: 24, fontSize: 14 }}>
          <Icon name="arrow_left" size={16} /> Back to home
        </button>
        <div style={{ background: c.surface, borderRadius: 24, border: `1px solid ${c.border}`, overflow: "hidden" }}>
          <div style={{ padding: "32px 36px 24px", background: `linear-gradient(135deg, ${c.accent}10, ${c.accent2}05)`, borderBottom: `1px solid ${c.border}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <div style={{ width: 40, height: 40, background: `linear-gradient(135deg, ${c.accent}, ${c.accent2})`, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name="wrench" size={18} />
              </div>
              <span style={{ fontWeight: 800, fontSize: 18, color: c.text }}>Smart Garage ERP</span>
            </div>
            <h2 style={{ margin: 0, fontSize: 26, fontWeight: 800, color: c.text, letterSpacing: "-0.03em" }}>Welcome back</h2>
            <p style={{ margin: "6px 0 0", color: c.muted, fontSize: 14 }}>Sign in to your workspace</p>
          </div>
          <div style={{ padding: "28px 36px 32px" }}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", color: c.muted, fontSize: 12, fontWeight: 600, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>Email</label>
              <input value={email} onChange={e => setEmail(e.target.value)}
                style={{ width: "100%", background: c.card, border: `1px solid ${c.border}`, borderRadius: 12, padding: "12px 16px", color: c.text, fontSize: 14, outline: "none", boxSizing: "border-box" }} />
            </div>
            <div style={{ marginBottom: 24 }}>
              <label style={{ display: "block", color: c.muted, fontSize: 12, fontWeight: 600, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>Password</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} onKeyDown={e => e.key === "Enter" && handleLogin()}
                style={{ width: "100%", background: c.card, border: `1px solid ${c.border}`, borderRadius: 12, padding: "12px 16px", color: c.text, fontSize: 14, outline: "none", boxSizing: "border-box" }} />
            </div>
            {error && <p style={{ color: c.danger, fontSize: 13, marginBottom: 16, background: `${c.danger}10`, padding: "10px 14px", borderRadius: 8 }}>{error}</p>}
            <button onClick={handleLogin} disabled={loading}
              style={{ width: "100%", background: `linear-gradient(135deg, ${c.accent}, ${c.accent2})`, border: "none", borderRadius: 12, padding: "14px", color: "#fff", cursor: "pointer", fontWeight: 700, fontSize: 16, opacity: loading ? 0.7 : 1 }}>
              {loading ? "Signing in..." : "Sign In →"}
            </button>
            <div style={{ marginTop: 24 }}>
              <p style={{ color: c.muted, fontSize: 12, marginBottom: 10, fontWeight: 600 }}>DEMO ACCOUNTS — Click to prefill:</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {demoAccounts.map(acc => (
                  <button key={acc.label} onClick={() => { setEmail(acc.email); setPassword(acc.pass); }}
                    style={{ background: `${acc.color}15`, border: `1px solid ${acc.color}30`, borderRadius: 8, padding: "8px 12px", color: acc.color, cursor: "pointer", fontSize: 12, fontWeight: 600, textAlign: "left" }}>
                    {acc.label}<br/><span style={{ opacity: 0.7, fontSize: 11 }}>{acc.email}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

// ─── DASHBOARD ────────────────────────────────────────────────────────────────
const Dashboard = ({ user, theme, onAI, cars = [], customers = [], bookings = [] }) => {
  const c = COLORS[theme];
  const revenueData = [18, 24, 21, 28, 32, 27, 35, 29, 38, 42, 36, 45];
  const activeCars = cars.filter(car => car.status !== "Delivered").length;
  const todayBookings = bookings.slice(0, 5);

  return (
    <div style={{ padding: "32px 28px", maxWidth: 1200 }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ margin: 0, fontSize: 28, fontWeight: 800, color: c.text, letterSpacing: "-0.03em" }}>
          Good morning, {user.name.split(" ")[0]} 👋
        </h1>
        <p style={{ margin: "6px 0 0", color: c.muted, fontSize: 14 }}>Here's what's happening at your garage today</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16, marginBottom: 28 }}>
        <StatCard icon="car" label="Active Vehicles" value={activeCars} change={12} color={c.accent} theme={theme} />
        <StatCard icon="dollar" label="Monthly Revenue" value="$28.4K" change={8} color={c.success} theme={theme} />
        <StatCard icon="users" label="Total Customers" value={customers.length} change={5} color={c.accent2} theme={theme} />
        <StatCard icon="wrench" label="Jobs Today" value={todayBookings.length} change={-3} color={c.warning} theme={theme} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20, marginBottom: 28 }}>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          style={{ background: c.card, borderRadius: 16, padding: 24, border: `1px solid ${c.border}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <h3 style={{ margin: 0, color: c.text, fontSize: 16, fontWeight: 700 }}>Revenue Trend</h3>
            <span style={{ color: c.muted, fontSize: 12 }}>Last 12 months</span>
          </div>
          <MiniChart data={revenueData} color={c.accent} height={100} />
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
            {["Jan","Mar","May","Jul","Sep","Nov"].map(m => <span key={m} style={{ color: c.muted, fontSize: 10 }}>{m}</span>)}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
          style={{ background: c.card, borderRadius: 16, padding: 24, border: `1px solid ${c.border}` }}>
          <h3 style={{ margin: "0 0 16px", color: c.text, fontSize: 16, fontWeight: 700 }}>Workflow Status</h3>
          {WORKFLOW_STAGES.map((stage, i) => {
            const count = cars.filter(car => car.status === stage).length;
            const maxCount = Math.max(cars.length, 1);
            return (
              <div key={stage} style={{ marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ color: c.muted, fontSize: 12 }}>{stage}</span>
                  <span style={{ color: c.text, fontSize: 12, fontWeight: 700 }}>{count}</span>
                </div>
                <div style={{ height: 4, background: c.border, borderRadius: 2 }}>
                  <motion.div initial={{ width: 0 }} animate={{ width: `${(count / maxCount) * 100}%` }} transition={{ delay: 0.3 + i * 0.05 }}
                    style={{ height: "100%", background: `linear-gradient(90deg, ${c.accent}, ${c.accent2})`, borderRadius: 2 }} />
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
          style={{ background: c.card, borderRadius: 16, padding: 24, border: `1px solid ${c.border}` }}>
          <h3 style={{ margin: "0 0 16px", color: c.text, fontSize: 16, fontWeight: 700 }}>Recent Activity</h3>
          {cars.slice(0, 4).map(car => (
            <div key={car.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: `1px solid ${c.border}` }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: `${c.accent}20`, display: "flex", alignItems: "center", justifyContent: "center", color: c.accent, flexShrink: 0 }}>
                <Icon name="car" size={16} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ margin: 0, color: c.text, fontSize: 13, fontWeight: 600 }}>{car.make} {car.model}</p>
                <p style={{ margin: "2px 0 0", color: c.muted, fontSize: 12 }}>{car.plate} · {car.technician || "Unassigned"}</p>
              </div>
              <StatusBadge status={car.status} theme={theme} />
            </div>
          ))}
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
          style={{ background: c.card, borderRadius: 16, padding: 24, border: `1px solid ${c.border}` }}>
          <h3 style={{ margin: "0 0 16px", color: c.text, fontSize: 16, fontWeight: 700 }}>Today's Bookings</h3>
          {todayBookings.length === 0 && <p style={{ color: c.muted, fontSize: 13 }}>No bookings yet.</p>}
          {todayBookings.map(b => (
            <div key={b.id} style={{ padding: "12px 0", borderBottom: `1px solid ${c.border}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <p style={{ margin: 0, color: c.text, fontSize: 13, fontWeight: 600 }}>{b.customer}</p>
                  <p style={{ margin: "2px 0 0", color: c.muted, fontSize: 12 }}>{b.service} · {b.time}</p>
                </div>
                <StatusBadge status={b.status} theme={theme} />
              </div>
            </div>
          ))}
          <button onClick={onAI}
            style={{ width: "100%", marginTop: 16, background: `linear-gradient(135deg, ${c.accent}20, ${c.accent2}20)`, border: `1px solid ${c.accent}30`, borderRadius: 12, padding: "12px", color: c.accent, cursor: "pointer", fontWeight: 600, fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
            <Icon name="ai" size={16} /> Open AI Diagnosis Assistant
          </button>
        </motion.div>
      </div>
    </div>
  );
};

// ─── CARS PAGE ────────────────────────────────────────────────────────────────
const CarsPage = ({ theme, user, cars, setCars, customers }) => {
  const c = COLORS[theme];
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [showInvoice, setShowInvoice] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [newCar, setNewCar] = useState({ plate: "", make: "", model: "", year: "", color: "", mileage: "" });

  const filtered = cars.filter(c =>
    (filter === "All" || c.status === filter) &&
    (c.make.toLowerCase().includes(search.toLowerCase()) || c.plate.toLowerCase().includes(search.toLowerCase()) || c.model.toLowerCase().includes(search.toLowerCase()))
  );

  const advanceStatus = (carId) => {
    setCars(prev => prev.map(c => {
      if (c.id !== carId) return c;
      const idx = WORKFLOW_STAGES.indexOf(c.status);
      return { ...c, status: idx < WORKFLOW_STAGES.length - 1 ? WORKFLOW_STAGES[idx + 1] : c.status };
    }));
  };

  return (
    <div style={{ padding: "32px 28px", maxWidth: 1200 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800, color: c.text, letterSpacing: "-0.03em" }}>Vehicle Management</h1>
          <p style={{ margin: "4px 0 0", color: c.muted, fontSize: 14 }}>{cars.length} vehicles registered</p>
        </div>
        <button onClick={() => setShowAdd(true)}
          style={{ background: `linear-gradient(135deg, ${c.accent}, ${c.accent2})`, border: "none", borderRadius: 12, padding: "12px 20px", color: "#fff", cursor: "pointer", fontWeight: 700, display: "flex", alignItems: "center", gap: 8 }}>
          <Icon name="plus" size={16} /> Add Vehicle
        </button>
      </div>
      <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
        <div style={{ position: "relative", flex: 1, minWidth: 200 }}>
          <div style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: c.muted }}>
            <Icon name="search" size={16} />
          </div>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by plate, make, or model..."
            style={{ width: "100%", background: c.card, border: `1px solid ${c.border}`, borderRadius: 12, padding: "11px 16px 11px 42px", color: c.text, fontSize: 14, outline: "none", boxSizing: "border-box" }} />
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {["All", ...WORKFLOW_STAGES].map(s => (
            <button key={s} onClick={() => setFilter(s)}
              style={{ padding: "10px 16px", borderRadius: 10, border: `1px solid ${filter === s ? c.accent : c.border}`, background: filter === s ? `${c.accent}20` : c.card, color: filter === s ? c.accent : c.muted, cursor: "pointer", fontSize: 13, fontWeight: 600, transition: "all 0.2s" }}>
              {s}
            </button>
          ))}
        </div>
      </div>
      <div style={{ display: "grid", gap: 12 }}>
        {filtered.length === 0 && (
          <div style={{ background: c.card, borderRadius: 16, border: `1px dashed ${c.border}`, padding: "48px 24px", textAlign: "center" }}>
            <Icon name="car" size={36} />
            <p style={{ margin: "12px 0 4px", color: c.text, fontWeight: 700, fontSize: 16 }}>No vehicles yet</p>
            <p style={{ margin: 0, color: c.muted, fontSize: 13 }}>Click "Add Vehicle" to get started</p>
          </div>
        )}
        {filtered.map((car, i) => (
          <motion.div key={car.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
            style={{ background: c.card, borderRadius: 16, border: `1px solid ${selected?.id === car.id ? c.accent : c.border}`, overflow: "hidden", cursor: "pointer", transition: "all 0.2s" }}
            onClick={() => setSelected(selected?.id === car.id ? null : car)}
          >
            <div style={{ padding: 20, display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: `${c.accent}15`, display: "flex", alignItems: "center", justifyContent: "center", color: c.accent, flexShrink: 0 }}>
                <Icon name="car" size={22} />
              </div>
              <div style={{ flex: 1, minWidth: 120 }}>
                <p style={{ margin: 0, fontWeight: 800, fontSize: 16, color: c.text }}>{car.make} {car.model} <span style={{ color: c.muted, fontWeight: 400 }}>({car.year})</span></p>
                <p style={{ margin: "3px 0 0", color: c.muted, fontSize: 13 }}>{car.plate} · {car.color} · {car.mileage.toLocaleString()} mi</p>
              </div>
              <div style={{ textAlign: "center" }}>
                <p style={{ margin: "0 0 4px", color: c.muted, fontSize: 11 }}>Technician</p>
                <p style={{ margin: 0, color: c.text, fontSize: 13, fontWeight: 600 }}>{car.technician || "—"}</p>
              </div>
              <div style={{ textAlign: "center" }}>
                <p style={{ margin: "0 0 4px", color: c.muted, fontSize: 11 }}>Est. Done</p>
                <p style={{ margin: 0, color: c.text, fontSize: 13, fontWeight: 600 }}>{car.estimatedDone}</p>
              </div>
              <StatusBadge status={car.status} theme={theme} />
            </div>
            <AnimatePresence>
              {selected?.id === car.id && (
                <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} style={{ overflow: "hidden" }}>
                  <div style={{ padding: "0 20px 20px", borderTop: `1px solid ${c.border}` }}>
                    <div style={{ paddingTop: 20, marginBottom: 20 }}>
                      <p style={{ margin: "0 0 10px", color: c.muted, fontSize: 12, fontWeight: 600, textTransform: "uppercase" }}>Workflow Progress</p>
                      <WorkflowProgress status={car.status} theme={theme} />
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 12, marginBottom: 16 }}>
                      <div style={{ background: c.surface, borderRadius: 10, padding: 12, border: `1px solid ${c.border}` }}>
                        <p style={{ margin: "0 0 4px", color: c.muted, fontSize: 11 }}>VIN</p>
                        <p style={{ margin: 0, color: c.text, fontSize: 12, fontFamily: "monospace" }}>{car.vin}</p>
                      </div>
                      <div style={{ background: c.surface, borderRadius: 10, padding: 12, border: `1px solid ${c.border}` }}>
                        <p style={{ margin: "0 0 4px", color: c.muted, fontSize: 11 }}>Last Service</p>
                        <p style={{ margin: 0, color: c.text, fontSize: 12 }}>{car.lastService}</p>
                      </div>
                      <div style={{ background: c.surface, borderRadius: 10, padding: 12, border: `1px solid ${c.border}` }}>
                        <p style={{ margin: "0 0 4px", color: c.muted, fontSize: 11 }}>Issues Reported</p>
                        <p style={{ margin: 0, color: c.text, fontSize: 12 }}>{car.issues.join(", ")}</p>
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                      {car.status !== "Delivered" && (user.role === "Admin" || user.role === "Engineer" || user.role === "Technician") && (
                        <button onClick={e => { e.stopPropagation(); advanceStatus(car.id); }}
                          style={{ background: c.success, border: "none", borderRadius: 10, padding: "10px 18px", color: "#fff", cursor: "pointer", fontWeight: 600, fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}>
                          <Icon name="chevronRight" size={14} /> Advance to {WORKFLOW_STAGES[WORKFLOW_STAGES.indexOf(car.status) + 1]}
                        </button>
                      )}
                      <button onClick={e => { e.stopPropagation(); setShowInvoice(car); }}
                        style={{ background: c.card, border: `1px solid ${c.border}`, borderRadius: 10, padding: "10px 18px", color: c.text, cursor: "pointer", fontWeight: 600, fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}>
                        <Icon name="file" size={14} /> Generate Invoice
                      </button>
                      <button onClick={e => { e.stopPropagation(); if (window.confirm(`Delete ${car.make} ${car.model} (${car.plate})?`)) { setCars(prev => prev.filter(c => c.id !== car.id)); setSelected(null); } }}
                        style={{ background: `${c.danger}15`, border: `1px solid ${c.danger}40`, borderRadius: 10, padding: "10px 18px", color: c.danger, cursor: "pointer", fontWeight: 600, fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}>
                        <Icon name="trash" size={14} /> Delete
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
      <AnimatePresence>
        {showInvoice && <InvoiceModal car={showInvoice} customer={MOCK_CUSTOMERS[0]} theme={theme} onClose={() => setShowInvoice(null)} />}
      </AnimatePresence>
      <AnimatePresence>
        {showAdd && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}
            onClick={e => e.target === e.currentTarget && setShowAdd(false)}
          >
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }}
              style={{ width: "100%", maxWidth: 500, background: c.surface, borderRadius: 20, border: `1px solid ${c.border}`, padding: 32 }}>
              <h3 style={{ margin: "0 0 24px", color: c.text, fontSize: 18, fontWeight: 700 }}>Add New Vehicle</h3>
              <div style={{ display: "grid", gap: 14 }}>
                {[["License Plate","plate","ABC-1234"],["Make","make","Toyota"],["Model","model","Camry"],["Year","year","2024"],["Color","color","Silver"],["Mileage","mileage","0"]].map(([label, field, ph]) => (
                  <div key={field}>
                    <label style={{ display: "block", color: c.muted, fontSize: 12, fontWeight: 600, marginBottom: 6 }}>{label.toUpperCase()}</label>
                    <input
                      value={newCar[field]}
                      onChange={e => setNewCar(prev => ({ ...prev, [field]: e.target.value }))}
                      placeholder={ph}
                      style={{ width: "100%", background: c.card, border: `1px solid ${c.border}`, borderRadius: 10, padding: "10px 14px", color: c.text, fontSize: 14, outline: "none", boxSizing: "border-box" }} />
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
                <button onClick={() => { setShowAdd(false); setNewCar({ plate: "", make: "", model: "", year: "", color: "", mileage: "" }); }}
                  style={{ flex: 1, padding: 12, background: c.card, border: `1px solid ${c.border}`, borderRadius: 10, color: c.muted, cursor: "pointer", fontWeight: 600 }}>Cancel</button>
                <button onClick={() => {
                  if (!newCar.plate || !newCar.make || !newCar.model) return alert("Please fill in Plate, Make, and Model.");
                  const car = {
                    id: Date.now(),
                    plate: newCar.plate,
                    make: newCar.make,
                    model: newCar.model,
                    year: parseInt(newCar.year) || new Date().getFullYear(),
                    color: newCar.color || "Unknown",
                    mileage: parseInt(newCar.mileage) || 0,
                    status: "Waiting",
                    technician: null,
                    estimatedDone: "",
                    issues: [],
                    vin: "",
                    lastService: new Date().toISOString().split("T")[0],
                    customerId: null,
                  };
                  setCars(prev => [car, ...prev]);
                  setShowAdd(false);
                  setNewCar({ plate: "", make: "", model: "", year: "", color: "", mileage: "" });
                }}
                  style={{ flex: 1, padding: 12, background: `linear-gradient(135deg, ${c.accent}, ${c.accent2})`, border: "none", borderRadius: 10, color: "#fff", cursor: "pointer", fontWeight: 700 }}>Add Vehicle</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ─── CUSTOMERS PAGE ───────────────────────────────────────────────────────────
const CustomersPage = ({ theme, customers, setCustomers }) => {
  const c = COLORS[theme];
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [newCust, setNewCust] = useState({ name: "", email: "", phone: "", address: "" });
  const filtered = customers.filter(cu =>
    cu.name.toLowerCase().includes(search.toLowerCase()) || cu.email.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div style={{ padding: "32px 28px", maxWidth: 1200 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800, color: c.text, letterSpacing: "-0.03em" }}>Customer Management</h1>
          <p style={{ margin: "4px 0 0", color: c.muted, fontSize: 14 }}>{customers.length} customers registered</p>
        </div>
        <button onClick={() => setShowAdd(true)} style={{ background: `linear-gradient(135deg, ${c.accent}, ${c.accent2})`, border: "none", borderRadius: 12, padding: "12px 20px", color: "#fff", cursor: "pointer", fontWeight: 700, display: "flex", alignItems: "center", gap: 8 }}>
          <Icon name="plus" size={16} /> Add Customer
        </button>
      </div>
      <div style={{ position: "relative", marginBottom: 20 }}>
        <div style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: c.muted }}>
          <Icon name="search" size={16} />
        </div>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search customers..."
          style={{ width: "100%", background: c.card, border: `1px solid ${c.border}`, borderRadius: 12, padding: "11px 16px 11px 42px", color: c.text, fontSize: 14, outline: "none", boxSizing: "border-box" }} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
        {filtered.length === 0 && (
          <div style={{ background: c.card, borderRadius: 16, border: `1px dashed ${c.border}`, padding: "48px 24px", textAlign: "center", gridColumn: "1/-1" }}>
            <Icon name="users" size={36} />
            <p style={{ margin: "12px 0 4px", color: c.text, fontWeight: 700, fontSize: 16 }}>No customers yet</p>
            <p style={{ margin: 0, color: c.muted, fontSize: 13 }}>Click "Add Customer" to get started</p>
          </div>
        )}
        {filtered.map((cu, i) => (
          <motion.div key={cu.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            style={{ background: c.card, borderRadius: 16, border: `1px solid ${c.border}`, padding: 24, position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: 0, right: 0, left: 0, height: 3, background: cu.status === "VIP" ? `linear-gradient(90deg, ${c.gold}, ${c.warning})` : `linear-gradient(90deg, ${c.accent}, ${c.accent2})` }} />
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: `linear-gradient(135deg, ${c.accent}, ${c.accent2})`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 16, flexShrink: 0 }}>
                {cu.name.split(" ").map(n => n[0]).join("")}
              </div>
              <div>
                <p style={{ margin: 0, fontWeight: 800, fontSize: 15, color: c.text }}>{cu.name}</p>
                <StatusBadge status={cu.status} theme={theme} />
              </div>
            </div>
            <div style={{ display: "grid", gap: 8, marginBottom: 16 }}>
              {[[cu.email], [cu.phone], [cu.address]].map((info, j) => (
                <p key={j} style={{ margin: 0, color: c.muted, fontSize: 12, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{info}</p>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, paddingTop: 14, borderTop: `1px solid ${c.border}` }}>
              {[["Cars", cu.cars || 0], ["Spent", `$${(cu.totalSpent || 0).toLocaleString()}`], ["Member Since", (cu.joinDate || "").slice(0, 7)]].map(([l, v]) => (
                <div key={l}>
                  <p style={{ margin: "0 0 2px", color: c.muted, fontSize: 10 }}>{l}</p>
                  <p style={{ margin: 0, color: c.text, fontWeight: 700, fontSize: 14 }}>{v}</p>
                </div>
              ))}
            </div>
            <button onClick={() => { if (window.confirm(`Delete ${cu.name}?`)) setCustomers(prev => prev.filter(x => x.id !== cu.id)); }}
              style={{ marginTop: 14, width: "100%", padding: "8px", background: `${c.danger}10`, border: `1px solid ${c.danger}30`, borderRadius: 8, color: c.danger, cursor: "pointer", fontWeight: 600, fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
              <Icon name="trash" size={13} /> Delete Customer
            </button>
          </motion.div>
        ))}
      </div>
      <AnimatePresence>
        {showAdd && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}
            onClick={e => e.target === e.currentTarget && setShowAdd(false)}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }}
              style={{ width: "100%", maxWidth: 460, background: c.surface, borderRadius: 20, border: `1px solid ${c.border}`, padding: 32 }}>
              <h3 style={{ margin: "0 0 24px", color: c.text, fontSize: 18, fontWeight: 700 }}>Add New Customer</h3>
              <div style={{ display: "grid", gap: 14 }}>
                {[["Full Name","name","Emma Wilson"],["Email","email","emma@email.com"],["Phone","phone","+1 555-0100"],["Address","address","123 Main St"]].map(([label, field, ph]) => (
                  <div key={field}>
                    <label style={{ display: "block", color: c.muted, fontSize: 12, fontWeight: 600, marginBottom: 6 }}>{label.toUpperCase()}</label>
                    <input value={newCust[field]} onChange={e => setNewCust(p => ({ ...p, [field]: e.target.value }))} placeholder={ph}
                      style={{ width: "100%", background: c.card, border: `1px solid ${c.border}`, borderRadius: 10, padding: "10px 14px", color: c.text, fontSize: 14, outline: "none", boxSizing: "border-box" }} />
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
                <button onClick={() => { setShowAdd(false); setNewCust({ name: "", email: "", phone: "", address: "" }); }}
                  style={{ flex: 1, padding: 12, background: c.card, border: `1px solid ${c.border}`, borderRadius: 10, color: c.muted, cursor: "pointer", fontWeight: 600 }}>Cancel</button>
                <button onClick={() => {
                  if (!newCust.name || !newCust.email) return alert("Name and Email are required.");
                  setCustomers(prev => [...prev, {
                    id: Date.now(), name: newCust.name, email: newCust.email,
                    phone: newCust.phone, address: newCust.address,
                    cars: 0, totalSpent: 0, joinDate: new Date().toISOString().split("T")[0], status: "Regular"
                  }]);
                  setShowAdd(false);
                  setNewCust({ name: "", email: "", phone: "", address: "" });
                }}
                  style={{ flex: 1, padding: 12, background: `linear-gradient(135deg, ${c.accent}, ${c.accent2})`, border: "none", borderRadius: 10, color: "#fff", cursor: "pointer", fontWeight: 700 }}>Add Customer</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ─── INVENTORY PAGE ───────────────────────────────────────────────────────────
const InventoryPage = ({ theme, inventory, setInventory }) => {
  const c = COLORS[theme];
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [newItem, setNewItem] = useState({ name: "", category: "", qty: "", unit: "", minQty: "", price: "", supplier: "", sku: "" });
  const filtered = inventory.filter(i =>
    i.name.toLowerCase().includes(search.toLowerCase()) || i.category.toLowerCase().includes(search.toLowerCase())
  );
  const lowStock = inventory.filter(i => i.qty < i.minQty);
  return (
    <div style={{ padding: "32px 28px", maxWidth: 1200 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800, color: c.text, letterSpacing: "-0.03em" }}>Inventory Management</h1>
          <p style={{ margin: "4px 0 0", color: c.muted, fontSize: 14 }}>{inventory.length} items tracked</p>
        </div>
        <button onClick={() => setShowAdd(true)} style={{ background: `linear-gradient(135deg, ${c.accent}, ${c.accent2})`, border: "none", borderRadius: 12, padding: "12px 20px", color: "#fff", cursor: "pointer", fontWeight: 700, display: "flex", alignItems: "center", gap: 8 }}>
          <Icon name="plus" size={16} /> Add Item
        </button>
      </div>
      {lowStock.length > 0 && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          style={{ background: `${c.warning}15`, border: `1px solid ${c.warning}40`, borderRadius: 14, padding: "14px 20px", marginBottom: 20, display: "flex", alignItems: "center", gap: 12 }}>
          <Icon name="bell" size={18} />
          <span style={{ color: c.warning, fontWeight: 600, fontSize: 14 }}>⚠ {lowStock.length} item{lowStock.length > 1 ? "s" : ""} below minimum stock: {lowStock.map(i => i.name).join(", ")}</span>
        </motion.div>
      )}
      <div style={{ position: "relative", marginBottom: 20 }}>
        <div style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: c.muted }}>
          <Icon name="search" size={16} />
        </div>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search parts & supplies..."
          style={{ width: "100%", background: c.card, border: `1px solid ${c.border}`, borderRadius: 12, padding: "11px 16px 11px 42px", color: c.text, fontSize: 14, outline: "none", boxSizing: "border-box" }} />
      </div>
      <div style={{ background: c.card, borderRadius: 16, border: `1px solid ${c.border}`, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: `1px solid ${c.border}`, background: c.surface }}>
              {["Item", "Category", "Stock", "Min Qty", "Unit Price", "Supplier", "Status", ""].map(h => (
                <th key={h} style={{ padding: "14px 16px", textAlign: "left", color: c.muted, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr>
                <td colSpan="8" style={{ padding: "48px 24px", textAlign: "center", color: c.muted }}>
                  <Icon name="box" size={32} />
                  <p style={{ margin: "12px 0 4px", color: c.text, fontWeight: 700, fontSize: 15 }}>No inventory items yet</p>
                  <p style={{ margin: 0, fontSize: 13 }}>Click "Add Item" to get started</p>
                </td>
              </tr>
            )}
            {filtered.map((item, i) => {
              const isLow = item.qty < item.minQty;
              return (
                <motion.tr key={item.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
                  style={{ borderBottom: `1px solid ${c.border}`, background: isLow ? `${c.danger}05` : "transparent" }}>
                  <td style={{ padding: "14px 16px" }}>
                    <p style={{ margin: 0, color: c.text, fontWeight: 600, fontSize: 14 }}>{item.name}</p>
                    <p style={{ margin: "2px 0 0", color: c.muted, fontSize: 11 }}>{item.sku}</p>
                  </td>
                  <td style={{ padding: "14px 16px", color: c.muted, fontSize: 13 }}>{item.category}</td>
                  <td style={{ padding: "14px 16px" }}>
                    <span style={{ color: isLow ? c.danger : c.text, fontWeight: 700, fontSize: 15 }}>{item.qty}</span>
                    <span style={{ color: c.muted, fontSize: 12 }}> {item.unit}</span>
                  </td>
                  <td style={{ padding: "14px 16px", color: c.muted, fontSize: 13 }}>{item.minQty}</td>
                  <td style={{ padding: "14px 16px", color: c.text, fontWeight: 600, fontSize: 13 }}>${item.price.toFixed(2)}</td>
                  <td style={{ padding: "14px 16px", color: c.muted, fontSize: 13 }}>{item.supplier}</td>
                  <td style={{ padding: "14px 16px" }}>
                    <span style={{ background: isLow ? `${c.danger}15` : `${c.success}15`, color: isLow ? c.danger : c.success, border: `1px solid ${isLow ? c.danger : c.success}30`, padding: "3px 10px", borderRadius: 999, fontSize: 11, fontWeight: 600 }}>
                      {isLow ? "LOW STOCK" : "OK"}
                    </span>
                  </td>
                  <td style={{ padding: "14px 16px" }}>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button onClick={() => {
                        const qty = parseInt(prompt(`Update qty for ${item.name} (current: ${item.qty}):`, item.qty));
                        if (!isNaN(qty) && qty >= 0) setInventory(prev => prev.map(it => it.id === item.id ? { ...it, qty } : it));
                      }} style={{ background: "none", border: "none", color: c.muted, cursor: "pointer" }}>
                        <Icon name="edit" size={14} />
                      </button>
                      <button onClick={() => { if (window.confirm(`Delete "${item.name}"?`)) setInventory(prev => prev.filter(it => it.id !== item.id)); }}
                        style={{ background: "none", border: "none", color: c.danger, cursor: "pointer", opacity: 0.7 }}>
                        <Icon name="trash" size={14} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <AnimatePresence>
        {showAdd && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}
            onClick={e => e.target === e.currentTarget && setShowAdd(false)}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }}
              style={{ width: "100%", maxWidth: 500, background: c.surface, borderRadius: 20, border: `1px solid ${c.border}`, padding: 32, maxHeight: "90vh", overflowY: "auto" }}>
              <h3 style={{ margin: "0 0 24px", color: c.text, fontSize: 18, fontWeight: 700 }}>Add Inventory Item</h3>
              <div style={{ display: "grid", gap: 14 }}>
                {[["Item Name","name","Engine Oil 5W-30"],["Category","category","Lubricants"],["Quantity","qty","10"],["Unit","unit","Quarts"],["Min Qty","minQty","5"],["Unit Price ($)","price","8.99"],["Supplier","supplier","AutoParts Co"],["SKU","sku","OIL-5W30-QT"]].map(([label, field, ph]) => (
                  <div key={field}>
                    <label style={{ display: "block", color: c.muted, fontSize: 12, fontWeight: 600, marginBottom: 6 }}>{label.toUpperCase()}</label>
                    <input value={newItem[field]} onChange={e => setNewItem(p => ({ ...p, [field]: e.target.value }))} placeholder={ph}
                      style={{ width: "100%", background: c.card, border: `1px solid ${c.border}`, borderRadius: 10, padding: "10px 14px", color: c.text, fontSize: 14, outline: "none", boxSizing: "border-box" }} />
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
                <button onClick={() => { setShowAdd(false); setNewItem({ name: "", category: "", qty: "", unit: "", minQty: "", price: "", supplier: "", sku: "" }); }}
                  style={{ flex: 1, padding: 12, background: c.card, border: `1px solid ${c.border}`, borderRadius: 10, color: c.muted, cursor: "pointer", fontWeight: 600 }}>Cancel</button>
                <button onClick={() => {
                  if (!newItem.name) return alert("Item name is required.");
                  setInventory(prev => [...prev, {
                    id: Date.now(), name: newItem.name, category: newItem.category || "General",
                    qty: parseInt(newItem.qty) || 0, unit: newItem.unit || "Units",
                    minQty: parseInt(newItem.minQty) || 5,
                    price: parseFloat(newItem.price) || 0,
                    supplier: newItem.supplier || "—", sku: newItem.sku || `SKU-${Date.now()}`
                  }]);
                  setShowAdd(false);
                  setNewItem({ name: "", category: "", qty: "", unit: "", minQty: "", price: "", supplier: "", sku: "" });
                }}
                  style={{ flex: 1, padding: 12, background: `linear-gradient(135deg, ${c.accent}, ${c.accent2})`, border: "none", borderRadius: 10, color: "#fff", cursor: "pointer", fontWeight: 700 }}>Add Item</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ─── ANALYTICS PAGE ───────────────────────────────────────────────────────────
const AnalyticsPage = ({ theme, cars = [], customers = [], inventory = [] }) => {
  const c = COLORS[theme];
  const monthlyRev = [18200, 24100, 21300, 28700, 32100, 27400, 35600, 29800, 38200, 42100, 36900, 45300];
  const serviceTypes = [
    { label: "Oil Change", value: 38, color: c.accent },
    { label: "Brake Service", value: 22, color: c.success },
    { label: "Engine Repair", value: 18, color: c.warning },
    { label: "Full Service", value: 14, color: c.accent2 },
    { label: "Other", value: 8, color: c.muted },
  ];
  // Derive tech performance from real car data
  const techMap = {};
  cars.forEach(car => {
    if (car.technician) {
      if (!techMap[car.technician]) techMap[car.technician] = { name: car.technician, jobs: 0, rating: (4.5 + Math.random() * 0.5).toFixed(1), revenue: 0 };
      techMap[car.technician].jobs += 1;
      techMap[car.technician].revenue += Math.floor(Math.random() * 400 + 200);
    }
  });
  const techPerf = Object.values(techMap).length > 0 ? Object.values(techMap) : [
    { name: "Sam Rivera", jobs: 47, rating: 4.9, revenue: 18400 },
    { name: "Jordan Lee", jobs: 38, rating: 4.7, revenue: 14200 },
    { name: "Alex Morgan", jobs: 29, rating: 4.8, revenue: 11800 },
  ];
  return (
    <div style={{ padding: "32px 28px", maxWidth: 1200 }}>
      <h1 style={{ margin: "0 0 8px", fontSize: 26, fontWeight: 800, color: c.text, letterSpacing: "-0.03em" }}>Analytics & Reports</h1>
      <p style={{ margin: "0 0 28px", color: c.muted, fontSize: 14 }}>Performance insights for {new Date().toLocaleString("default", { month: "long", year: "numeric" })}</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 14, marginBottom: 24 }}>
        {[["Total Revenue", "$318.7K", "+18%", c.accent], ["Avg. Job Value", "$245", "+8%", c.success], ["Customer Satisfaction", "4.8/5", "+0.2", c.warning], ["Repeat Customers", `${customers.length}`, "+12%", c.accent2]].map(([l, v, ch, col]) => (
          <motion.div key={l} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            style={{ background: c.card, borderRadius: 14, padding: 20, border: `1px solid ${c.border}` }}>
            <p style={{ margin: "0 0 6px", color: c.muted, fontSize: 12 }}>{l}</p>
            <p style={{ margin: "0 0 4px", color: col, fontSize: 22, fontWeight: 800 }}>{v}</p>
            <p style={{ margin: 0, color: c.success, fontSize: 12, fontWeight: 600 }}>↑ {ch} vs last year</p>
          </motion.div>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20, marginBottom: 24 }}>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          style={{ background: c.card, borderRadius: 16, padding: 24, border: `1px solid ${c.border}` }}>
          <h3 style={{ margin: "0 0 20px", color: c.text, fontSize: 16, fontWeight: 700 }}>Monthly Revenue (12 Months)</h3>
          <div style={{ display: "flex", gap: 6, alignItems: "flex-end", height: 140 }}>
            {monthlyRev.map((v, i) => {
              const max = Math.max(...monthlyRev);
              const months = ["J","F","M","A","M","J","J","A","S","O","N","D"];
              return (
                <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                  <motion.div initial={{ height: 0 }} animate={{ height: `${(v / max) * 110}px` }} transition={{ delay: i * 0.04, duration: 0.5 }}
                    style={{ width: "100%", background: i === 11 ? `linear-gradient(180deg, ${c.accent}, ${c.accent2})` : `${c.accent}40`, borderRadius: "4px 4px 0 0", minHeight: 4 }} />
                  <span style={{ color: c.muted, fontSize: 9 }}>{months[i]}</span>
                </div>
              );
            })}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
          style={{ background: c.card, borderRadius: 16, padding: 24, border: `1px solid ${c.border}` }}>
          <h3 style={{ margin: "0 0 20px", color: c.text, fontSize: 16, fontWeight: 700 }}>Services Mix</h3>
          {serviceTypes.map((s, i) => (
            <div key={s.label} style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                <span style={{ color: c.muted, fontSize: 12 }}>{s.label}</span>
                <span style={{ color: c.text, fontSize: 12, fontWeight: 700 }}>{s.value}%</span>
              </div>
              <div style={{ height: 6, background: c.border, borderRadius: 3 }}>
                <motion.div initial={{ width: 0 }} animate={{ width: `${s.value}%` }} transition={{ delay: i * 0.05, duration: 0.6 }}
                  style={{ height: "100%", background: s.color, borderRadius: 3 }} />
              </div>
            </div>
          ))}
        </motion.div>
      </div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
        style={{ background: c.card, borderRadius: 16, border: `1px solid ${c.border}`, overflow: "hidden" }}>
        <div style={{ padding: "20px 24px", borderBottom: `1px solid ${c.border}` }}>
          <h3 style={{ margin: 0, color: c.text, fontSize: 16, fontWeight: 700 }}>Technician Performance</h3>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: `1px solid ${c.border}`, background: c.surface }}>
              {["Technician", "Jobs Completed", "Rating", "Revenue Generated", "Performance"].map(h => (
                <th key={h} style={{ padding: "12px 20px", textAlign: "left", color: c.muted, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {techPerf.map((t, i) => (
              <tr key={t.name} style={{ borderBottom: `1px solid ${c.border}` }}>
                <td style={{ padding: "16px 20px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 10, background: `linear-gradient(135deg, ${c.accent}, ${c.accent2})`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 12 }}>
                      {t.name.split(" ").map(n=>n[0]).join("")}
                    </div>
                    <span style={{ color: c.text, fontWeight: 600 }}>{t.name}</span>
                  </div>
                </td>
                <td style={{ padding: "16px 20px", color: c.text, fontWeight: 700 }}>{t.jobs}</td>
                <td style={{ padding: "16px 20px", color: c.gold, fontWeight: 700 }}>★ {t.rating}</td>
                <td style={{ padding: "16px 20px", color: c.success, fontWeight: 700 }}>${t.revenue.toLocaleString()}</td>
                <td style={{ padding: "16px 20px" }}>
                  <div style={{ width: 100, height: 6, background: c.border, borderRadius: 3 }}>
                    <div style={{ width: `${(t.jobs / 50) * 100}%`, height: "100%", background: `linear-gradient(90deg, ${c.accent}, ${c.accent2})`, borderRadius: 3 }} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
};

// ─── SETTINGS PAGE ────────────────────────────────────────────────────────────
const SettingsPage = ({ user, theme, toggleTheme }) => {
  const c = COLORS[theme];
  const roles = ["Admin", "Engineer", "Technician", "Customer"];
  return (
    <div style={{ padding: "32px 28px", maxWidth: 800 }}>
      <h1 style={{ margin: "0 0 8px", fontSize: 26, fontWeight: 800, color: c.text, letterSpacing: "-0.03em" }}>Settings</h1>
      <p style={{ margin: "0 0 32px", color: c.muted, fontSize: 14 }}>Manage your account and preferences</p>
      <div style={{ display: "grid", gap: 20 }}>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          style={{ background: c.card, borderRadius: 16, border: `1px solid ${c.border}`, overflow: "hidden" }}>
          <div style={{ padding: "18px 24px", borderBottom: `1px solid ${c.border}`, fontWeight: 700, color: c.text }}>Profile Information</div>
          <div style={{ padding: 24 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
              <div style={{ width: 64, height: 64, borderRadius: 18, background: `linear-gradient(135deg, ${c.accent}, ${c.accent2})`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 22 }}>
                {user.avatar}
              </div>
              <div>
                <p style={{ margin: 0, fontWeight: 800, fontSize: 18, color: c.text }}>{user.name}</p>
                <p style={{ margin: "4px 0 0", color: c.muted, fontSize: 14 }}>{user.email}</p>
                <StatusBadge status={user.role} theme={theme} />
              </div>
            </div>
            <div style={{ display: "grid", gap: 14 }}>
              {[["Full Name", user.name], ["Email Address", user.email], ["Role", user.role]].map(([label, val]) => (
                <div key={label}>
                  <label style={{ display: "block", color: c.muted, fontSize: 12, fontWeight: 600, marginBottom: 6, textTransform: "uppercase" }}>{label}</label>
                  <input defaultValue={val} style={{ width: "100%", background: c.surface, border: `1px solid ${c.border}`, borderRadius: 10, padding: "10px 14px", color: c.text, fontSize: 14, outline: "none", boxSizing: "border-box" }} />
                </div>
              ))}
            </div>
            <button style={{ marginTop: 20, background: `linear-gradient(135deg, ${c.accent}, ${c.accent2})`, border: "none", borderRadius: 10, padding: "12px 24px", color: "#fff", cursor: "pointer", fontWeight: 700 }}>
              Save Changes
            </button>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          style={{ background: c.card, borderRadius: 16, border: `1px solid ${c.border}`, overflow: "hidden" }}>
          <div style={{ padding: "18px 24px", borderBottom: `1px solid ${c.border}`, fontWeight: 700, color: c.text }}>Appearance</div>
          <div style={{ padding: 24 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <p style={{ margin: 0, fontWeight: 600, color: c.text }}>Dark Mode</p>
                <p style={{ margin: "4px 0 0", color: c.muted, fontSize: 13 }}>Toggle between light and dark theme</p>
              </div>
              <button onClick={toggleTheme}
                style={{ width: 52, height: 28, background: theme === "dark" ? c.accent : c.border, borderRadius: 14, border: "none", cursor: "pointer", position: "relative", transition: "background 0.3s" }}>
                <div style={{ width: 20, height: 20, background: "#fff", borderRadius: "50%", position: "absolute", top: 4, left: theme === "dark" ? 28 : 4, transition: "left 0.3s" }} />
              </button>
            </div>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          style={{ background: c.card, borderRadius: 16, border: `1px solid ${c.border}`, overflow: "hidden" }}>
          <div style={{ padding: "18px 24px", borderBottom: `1px solid ${c.border}`, fontWeight: 700, color: c.text }}>Tech Stack</div>
          <div style={{ padding: 24, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 12 }}>
            {[["Next.js", "Frontend Framework"], ["Tailwind CSS", "Styling"], ["Node.js", "Runtime"], ["Express", "API Server"], ["PostgreSQL", "Database"], ["Prisma ORM", "Database ORM"], ["Framer Motion", "Animations"], ["Claude AI", "AI Diagnosis"]].map(([tech, desc]) => (
              <div key={tech} style={{ background: c.surface, borderRadius: 10, padding: 12, border: `1px solid ${c.border}` }}>
                <p style={{ margin: "0 0 2px", fontWeight: 700, fontSize: 13, color: c.accent }}>{tech}</p>
                <p style={{ margin: 0, color: c.muted, fontSize: 11 }}>{desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

// ─── SIDEBAR ──────────────────────────────────────────────────────────────────
const Sidebar = ({ user, theme, page, setPage, onLogout, toggleTheme, notifCount, collapsed, setCollapsed }) => {
  const c = COLORS[theme];
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: "dashboard" },
    { id: "cars", label: "Vehicles", icon: "car" },
    { id: "customers", label: "Customers", icon: "users" },
    { id: "inventory", label: "Inventory", icon: "box" },
    { id: "analytics", label: "Analytics", icon: "chart" },
    { id: "settings", label: "Settings", icon: "settings" },
  ];
  const w = collapsed ? 68 : 240;
  return (
    <motion.div animate={{ width: w }} transition={{ duration: 0.3 }}
      style={{ background: c.surface, borderRight: `1px solid ${c.border}`, height: "100vh", display: "flex", flexDirection: "column", position: "relative", overflow: "hidden", flexShrink: 0 }}>
      <div style={{ padding: collapsed ? "20px 14px" : "20px 20px", borderBottom: `1px solid ${c.border}`, display: "flex", alignItems: "center", gap: 10, minHeight: 70 }}>
        <div style={{ width: 36, height: 36, background: `linear-gradient(135deg, ${c.accent}, ${c.accent2})`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <Icon name="wrench" size={18} />
        </div>
        {!collapsed && <span style={{ fontWeight: 800, fontSize: 15, color: c.text, whiteSpace: "nowrap", letterSpacing: "-0.02em" }}>Smart Garage</span>}
        {!collapsed && (
          <button onClick={() => setCollapsed(true)} style={{ marginLeft: "auto", background: "none", border: "none", color: c.muted, cursor: "pointer", padding: 4 }}>
            <Icon name="arrow_left" size={14} />
          </button>
        )}
        {collapsed && (
          <button onClick={() => setCollapsed(false)} style={{ position: "absolute", right: 8, top: 22, background: "none", border: "none", color: c.muted, cursor: "pointer" }}>
            <Icon name="menu" size={14} />
          </button>
        )}
      </div>
      <nav style={{ flex: 1, padding: "12px 10px", display: "flex", flexDirection: "column", gap: 2, overflowY: "auto" }}>
        {navItems.map(item => {
          const active = page === item.id;
          return (
            <button key={item.id} onClick={() => setPage(item.id)}
              style={{ display: "flex", alignItems: "center", gap: 12, padding: collapsed ? "11px 14px" : "11px 16px", borderRadius: 12, border: "none", background: active ? `linear-gradient(135deg, ${c.accent}20, ${c.accent2}10)` : "transparent", color: active ? c.accent : c.muted, cursor: "pointer", fontWeight: active ? 700 : 500, fontSize: 14, transition: "all 0.2s", textAlign: "left", position: "relative" }}>
              {active && <div style={{ position: "absolute", left: 0, top: "20%", bottom: "20%", width: 3, background: `linear-gradient(180deg, ${c.accent}, ${c.accent2})`, borderRadius: 2 }} />}
              <Icon name={item.icon} size={18} />
              {!collapsed && <span style={{ whiteSpace: "nowrap" }}>{item.label}</span>}
              {item.id === "dashboard" && notifCount > 0 && !collapsed && (
                <span style={{ marginLeft: "auto", background: c.danger, color: "#fff", borderRadius: 999, fontSize: 10, fontWeight: 800, padding: "1px 7px" }}>{notifCount}</span>
              )}
            </button>
          );
        })}
      </nav>
      <div style={{ padding: "12px 10px", borderTop: `1px solid ${c.border}` }}>
        <button onClick={toggleTheme} style={{ display: "flex", alignItems: "center", gap: 12, padding: collapsed ? "10px 14px" : "10px 16px", borderRadius: 12, border: "none", background: "transparent", color: c.muted, cursor: "pointer", width: "100%", marginBottom: 4 }}>
          <Icon name={theme === "dark" ? "sun" : "moon"} size={18} />
          {!collapsed && <span style={{ fontSize: 14 }}>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>}
        </button>
        <button onClick={onLogout} style={{ display: "flex", alignItems: "center", gap: 12, padding: collapsed ? "10px 14px" : "10px 16px", borderRadius: 12, border: "none", background: "transparent", color: c.danger, cursor: "pointer", width: "100%" }}>
          <Icon name="logout" size={18} />
          {!collapsed && <span style={{ fontSize: 14, fontWeight: 600 }}>Sign Out</span>}
        </button>
        {!collapsed && (
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 8px 4px" }}>
            <div style={{ width: 32, height: 32, borderRadius: 9, background: `linear-gradient(135deg, ${c.accent}, ${c.accent2})`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 12, flexShrink: 0 }}>
              {user.avatar}
            </div>
            <div style={{ overflow: "hidden" }}>
              <p style={{ margin: 0, color: c.text, fontSize: 13, fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{user.name}</p>
              <p style={{ margin: 0, color: c.muted, fontSize: 11 }}>{user.role}</p>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

// ─── NOTIFICATIONS PANEL ──────────────────────────────────────────────────────
const NotificationsPanel = ({ theme, onClose }) => {
  const c = COLORS[theme];
  const typeColor = { warning: c.warning, success: c.success, info: c.accent };
  return (
    <motion.div initial={{ opacity: 0, x: 20, scale: 0.95 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0, x: 20 }}
      style={{ position: "absolute", top: 60, right: 16, width: 340, background: c.surface, borderRadius: 16, border: `1px solid ${c.border}`, zIndex: 500, overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }}>
      <div style={{ padding: "16px 20px", borderBottom: `1px solid ${c.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontWeight: 700, color: c.text }}>Notifications</span>
        <button onClick={onClose} style={{ background: "none", border: "none", color: c.muted, cursor: "pointer" }}><Icon name="x" size={16} /></button>
      </div>
      {MOCK_NOTIFICATIONS.map(n => (
        <div key={n.id} style={{ padding: "14px 20px", borderBottom: `1px solid ${c.border}`, background: n.read ? "transparent" : `${typeColor[n.type]}08`, display: "flex", gap: 12, alignItems: "flex-start" }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: typeColor[n.type], flexShrink: 0, marginTop: 5 }} />
          <div style={{ flex: 1 }}>
            <p style={{ margin: 0, color: c.text, fontSize: 13, lineHeight: 1.5 }}>{n.msg}</p>
            <p style={{ margin: "4px 0 0", color: c.muted, fontSize: 11 }}>{n.time}</p>
          </div>
        </div>
      ))}
    </motion.div>
  );
};

// ─── TOP BAR ──────────────────────────────────────────────────────────────────
const TopBar = ({ page, theme, user, onAI, notifications }) => {
  const c = COLORS[theme];
  const [showNotif, setShowNotif] = useState(false);
  const unread = notifications.filter(n => !n.read).length;
  const labels = { dashboard: "Dashboard", cars: "Vehicle Management", customers: "Customer Management", inventory: "Inventory", analytics: "Analytics", settings: "Settings" };
  return (
    <div style={{ height: 64, borderBottom: `1px solid ${c.border}`, display: "flex", alignItems: "center", padding: "0 24px", justifyContent: "space-between", background: `${c.surface}e0`, backdropFilter: "blur(10px)", position: "sticky", top: 0, zIndex: 100 }}>
      <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: c.text }}>{labels[page] || page}</h2>
      <div style={{ display: "flex", gap: 10, alignItems: "center", position: "relative" }}>
        <button onClick={onAI}
          style={{ display: "flex", alignItems: "center", gap: 8, background: `linear-gradient(135deg, ${c.accent}20, ${c.accent2}15)`, border: `1px solid ${c.accent}30`, borderRadius: 10, padding: "8px 14px", color: c.accent, cursor: "pointer", fontWeight: 600, fontSize: 13 }}>
          <Icon name="ai" size={15} /> AI Diagnosis
        </button>
        <button onClick={() => setShowNotif(s => !s)} style={{ position: "relative", background: c.card, border: `1px solid ${c.border}`, borderRadius: 10, padding: "9px 12px", color: c.muted, cursor: "pointer" }}>
          <Icon name="bell" size={18} />
          {unread > 0 && <span style={{ position: "absolute", top: 4, right: 4, width: 16, height: 16, borderRadius: "50%", background: c.danger, color: "#fff", fontSize: 9, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>{unread}</span>}
        </button>
        <AnimatePresence>
          {showNotif && <NotificationsPanel theme={theme} onClose={() => setShowNotif(false)} />}
        </AnimatePresence>
      </div>
    </div>
  );
};

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function SmartGarageERP() {
  const [appState, setAppState] = useState("landing"); // landing | login | app
  const [theme, setTheme] = useState("dark");
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("dashboard");
  const [showAI, setShowAI] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // ── Central Data State ─────────────────────────────────────────────────────
  const [cars, setCars] = useState(MOCK_CARS);
  const [customers, setCustomers] = useState(MOCK_CUSTOMERS);
  const [inventory, setInventory] = useState(MOCK_INVENTORY);
  const [bookings, setBookings] = useState(MOCK_BOOKINGS);
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);

  const c = COLORS[theme];

  // Auto-generate notifications when stock is low
  useEffect(() => {
    const lowItems = inventory.filter(i => i.qty < i.minQty);
    setNotifications(prev => {
      const existing = prev.filter(n => !n.msg.includes("stock"));
      const newAlerts = lowItems.map((item, idx) => ({
        id: Date.now() + idx,
        type: "warning",
        msg: `${item.name} stock is below minimum (${item.qty} < ${item.minQty})`,
        time: "just now",
        read: false,
      }));
      return [...newAlerts, ...existing];
    });
  }, [inventory]);

  const toggleTheme = () => setTheme(t => t === "dark" ? "light" : "dark");

  const handleLogin = (loggedUser) => {
    setUser(loggedUser);
    setAppState("app");
    setPage("dashboard");
  };

  const handleLogout = () => {
    setUser(null);
    setAppState("landing");
  };

  if (appState === "landing") {
    return (
      <>
        <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&display=swap'); * { margin: 0; padding: 0; box-sizing: border-box; } body { font-family: 'DM Sans', sans-serif; }`}</style>
        <LandingPage onLogin={() => setAppState("login")} theme={theme} toggleTheme={toggleTheme} />
      </>
    );
  }

  if (appState === "login") {
    return (
      <>
        <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&display=swap'); * { margin: 0; padding: 0; box-sizing: border-box; } body { font-family: 'DM Sans', sans-serif; background: ${c.bg}; }`}</style>
        <LoginPage onLogin={handleLogin} onBack={() => setAppState("landing")} theme={theme} />
      </>
    );
  }

  const pageComponents = {
    dashboard: <Dashboard user={user} theme={theme} onAI={() => setShowAI(true)} cars={cars} customers={customers} bookings={bookings} />,
    cars: <CarsPage theme={theme} user={user} cars={cars} setCars={setCars} customers={customers} />,
    customers: <CustomersPage theme={theme} customers={customers} setCustomers={setCustomers} />,
    inventory: <InventoryPage theme={theme} inventory={inventory} setInventory={setInventory} />,
    analytics: <AnalyticsPage theme={theme} cars={cars} customers={customers} inventory={inventory} />,
    settings: <SettingsPage user={user} theme={theme} toggleTheme={toggleTheme} />,
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'DM Sans', sans-serif; background: ${c.bg}; color: ${c.text}; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: ${c.border}; border-radius: 3px; }
        input::placeholder { color: ${c.muted}; }
        button { font-family: 'DM Sans', sans-serif; }
      `}</style>
      <div style={{ display: "flex", height: "100vh", background: c.bg, overflow: "hidden" }}>
        <Sidebar user={user} theme={theme} page={page} setPage={setPage} onLogout={handleLogout} toggleTheme={toggleTheme}
          notifCount={notifications.filter(n => !n.read).length} collapsed={sidebarCollapsed} setCollapsed={setSidebarCollapsed} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <TopBar page={page} theme={theme} user={user} onAI={() => setShowAI(true)} notifications={notifications} />
          <div style={{ flex: 1, overflowY: "auto" }}>
            <AnimatePresence mode="wait">
              <motion.div key={page} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
                {pageComponents[page]}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {showAI && <AIDiagnosisModal theme={theme} onClose={() => setShowAI(false)} />}
      </AnimatePresence>
    </>
  );
}