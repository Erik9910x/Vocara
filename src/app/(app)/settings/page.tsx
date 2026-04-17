"use client";

import { useState, useEffect, useRef } from "react";
import { getSettings, saveSettings, exportData, importData, downloadJSON, getFlashcards, getProgress, getNotebooks } from "@/lib/storage";
import { generateBackupCode } from "@/lib/supabase";
import type { AppSettings, ExportData } from "@/types";

export default function SettingsPage() {
  const [settings, setSettings] = useState<AppSettings | null>(null);
  const [notification, setNotification] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [backupCode, setBackupCode] = useState("");
  const [restoreCode, setRestoreCode] = useState("");
  const [backupLoading, setBackupLoading] = useState(false);
  const [restoreLoading, setRestoreLoading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => { setSettings(getSettings()); }, []);

  const notify = (type: "success" | "error", message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 4000);
  };

  // ─── Cloud Backup ───
  const handleCloudBackup = async () => {
    setBackupLoading(true);
    try {
      const code = generateBackupCode();
      const data = exportData();

      const res = await fetch("/api/backup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, data }),
      });

      if (res.ok) {
        setBackupCode(code);
        notify("success", "Backup saved to cloud!");
      } else {
        const err = await res.json();
        notify("error", err.error || "Backup failed");
      }
    } catch {
      notify("error", "Failed to connect to cloud");
    } finally {
      setBackupLoading(false);
    }
  };

  const handleCloudRestore = async () => {
    if (!restoreCode.trim()) return;
    setRestoreLoading(true);
    try {
      const res = await fetch(`/api/backup?code=${encodeURIComponent(restoreCode.trim())}`);
      const result = await res.json();

      if (res.ok && result.data) {
        importData(result.data);
        setSettings(getSettings());
        notify("success", `Restored! ${result.data.flashcards?.length || 0} flashcards recovered.`);
        setRestoreCode("");
      } else {
        notify("error", result.error || "Restore failed");
      }
    } catch {
      notify("error", "Failed to connect to cloud");
    } finally {
      setRestoreLoading(false);
    }
  };

  // ─── Local Export/Import ───
  const handleExport = () => {
    const data = exportData();
    downloadJSON(`vocara-backup-${new Date().toISOString().slice(0, 10)}.json`, data);
    notify("success", "Data exported!");
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target?.result as string) as ExportData;
        const result = importData(data);
        notify(result.success ? "success" : "error", result.message);
      } catch { notify("error", "Invalid JSON file"); }
    };
    reader.readAsText(file);
    if (fileRef.current) fileRef.current.value = "";
  };

  const handleSave = () => {
    if (settings) { saveSettings(settings); notify("success", "Settings saved!"); }
  };

  if (!settings) return null;

  const cards = getFlashcards();
  const progress = getProgress();
  const notebooks = getNotebooks();

  return (
    <div className="space-y-8 max-w-[600px]">
      <div>
        <h1 className="text-[32px] font-bold text-white tracking-[-1px]">Settings</h1>
        <p className="text-[15px] text-[#666] mt-1">Configure your learning preferences</p>
      </div>

      {notification && (
        <div className={`px-4 py-3 rounded-2xl text-[14px] animate-fade-in ${
          notification.type === "success" ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400" : "bg-red-500/10 border border-red-500/20 text-red-400"
        }`}>
          {notification.type === "success" ? "✅" : "❌"} {notification.message}
        </div>
      )}

      {/* ─── Cloud Backup ─── */}
      <div className="expo-card p-6 space-y-5">
        <div className="flex items-center gap-2">
          <span className="text-lg">☁️</span>
          <h2 className="text-[15px] font-semibold text-white">Cloud Backup</h2>
        </div>
        <p className="text-[13px] text-[#666]">
          Save your data to the cloud with a short code. Use this code on any device to restore.
        </p>

        {/* Backup */}
        <div className="space-y-3">
          <button
            onClick={handleCloudBackup}
            disabled={backupLoading}
            className="w-full py-3 text-[14px] font-medium text-black bg-white rounded-full hover:bg-[#e0e0e0] transition-colors disabled:opacity-50"
          >
            {backupLoading ? "Saving..." : "☁️ Backup to Cloud"}
          </button>

          {backupCode && (
            <div className="p-4 bg-[#1a1a1a] rounded-2xl text-center space-y-2">
              <p className="text-[13px] text-[#666]">Your backup code:</p>
              <p className="text-[24px] font-bold text-white tracking-[4px] font-mono select-all">{backupCode}</p>
              <p className="text-[12px] text-[#444]">Save this code! Expires in 30 days.</p>
              <button
                onClick={() => { navigator.clipboard.writeText(backupCode); notify("success", "Code copied!"); }}
                className="px-4 py-1.5 text-[13px] text-[#999] border border-[#333] rounded-full hover:text-white transition-colors"
              >
                📋 Copy Code
              </button>
            </div>
          )}
        </div>

        {/* Restore */}
        <div className="pt-3 border-t border-[#222] space-y-3">
          <p className="text-[13px] text-[#999]">Restore from backup</p>
          <div className="flex gap-2">
            <input
              value={restoreCode}
              onChange={(e) => setRestoreCode(e.target.value.toUpperCase())}
              placeholder="VOCARA-XXXXX"
              className="flex-1 px-4 py-2.5 bg-[#1a1a1a] border border-[#222] rounded-full text-[14px] text-white placeholder-[#444] text-center tracking-[2px] font-mono focus:outline-none focus:border-[#444]"
            />
            <button
              onClick={handleCloudRestore}
              disabled={restoreLoading || !restoreCode.trim()}
              className="px-5 py-2.5 text-[14px] font-medium text-[#999] border border-[#333] rounded-full hover:text-white hover:border-[#555] transition-colors disabled:opacity-40"
            >
              {restoreLoading ? "..." : "📥 Restore"}
            </button>
          </div>
        </div>
      </div>

      {/* ─── Study Preferences ─── */}
      <div className="expo-card p-6 space-y-5">
        <h2 className="text-[15px] font-semibold text-white">Study Preferences</h2>
        <div className="space-y-4">
          {[
            { label: "Daily Goal", desc: "Cards to review per day", value: settings.dailyGoal, options: [5,10,15,20,30,50], key: "dailyGoal" as const, suffix: " cards" },
            { label: "Quiz Size", desc: "Questions per quiz", value: settings.defaultQuizSize, options: [5,10,15,20], key: "defaultQuizSize" as const, suffix: " questions" },
          ].map((item) => (
            <div key={item.key} className="flex items-center justify-between">
              <div>
                <p className="text-[14px] text-white">{item.label}</p>
                <p className="text-[12px] text-[#666]">{item.desc}</p>
              </div>
              <select
                value={item.value}
                onChange={(e) => setSettings({ ...settings, [item.key]: Number(e.target.value) })}
                className="px-3 py-2 bg-[#1a1a1a] border border-[#222] rounded-xl text-[14px] text-white focus:outline-none"
              >
                {item.options.map((n) => <option key={n} value={n}>{n}{item.suffix}</option>)}
              </select>
            </div>
          ))}
          {[
            { label: "Show IPA", desc: "Display pronunciation", key: "showIPA" as const, value: settings.showIPA },
            { label: "Show Examples", desc: "Display example sentences", key: "showExample" as const, value: settings.showExample },
          ].map((item) => (
            <div key={item.key} className="flex items-center justify-between">
              <div>
                <p className="text-[14px] text-white">{item.label}</p>
                <p className="text-[12px] text-[#666]">{item.desc}</p>
              </div>
              <button
                onClick={() => setSettings({ ...settings, [item.key]: !item.value })}
                className={`w-11 h-6 rounded-full transition-colors ${item.value ? "bg-white" : "bg-[#333]"}`}
              >
                <div className={`w-4 h-4 rounded-full shadow transition-transform mx-1 ${item.value ? "translate-x-5 bg-black" : "translate-x-0 bg-[#999]"}`} />
              </button>
            </div>
          ))}
        </div>
        <button onClick={handleSave} className="w-full py-3 text-[14px] font-medium text-black bg-white rounded-full hover:bg-[#e0e0e0] transition-colors">
          Save Settings
        </button>
      </div>

      {/* ─── Data Overview ─── */}
      <div className="expo-card p-6 space-y-5">
        <h2 className="text-[15px] font-semibold text-white">Data Overview</h2>
        <div className="grid grid-cols-4 gap-3">
          {[
            { value: cards.length, label: "Cards" },
            { value: notebooks.length, label: "Notebooks" },
            { value: progress.totalReviews, label: "Reviews" },
            { value: progress.quizSessions?.length || 0, label: "Quizzes" },
          ].map((s) => (
            <div key={s.label} className="text-center p-3 bg-[#1a1a1a] rounded-2xl">
              <div className="text-xl font-bold text-white">{s.value}</div>
              <div className="text-[11px] text-[#666]">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="space-y-2 pt-3 border-t border-[#222]">
          <p className="text-[13px] text-[#666] mb-2">Local file backup</p>
          <button onClick={handleExport} className="w-full py-2.5 text-[14px] text-[#999] border border-[#222] rounded-full hover:text-white hover:border-[#444] transition-colors">
            📥 Export JSON
          </button>
          <button onClick={() => fileRef.current?.click()} className="w-full py-2.5 text-[14px] text-[#999] border border-[#222] rounded-full hover:text-white hover:border-[#444] transition-colors">
            📤 Import JSON
          </button>
          <input ref={fileRef} type="file" accept=".json" onChange={handleImport} className="hidden" />
        </div>
      </div>

      {/* ─── AI Status ─── */}
      <div className="expo-card p-6 space-y-3">
        <h2 className="text-[15px] font-semibold text-white">AI Configuration</h2>
        <p className="text-[14px] text-[#666]">
          AI powered by <span className="text-white font-medium">Groq</span> with 15 rotating API keys.
        </p>
        <div className="flex items-center gap-2 text-[13px] text-emerald-400">
          <div className="w-2 h-2 rounded-full bg-emerald-400" />
          AI service active
        </div>
      </div>
    </div>
  );
}
