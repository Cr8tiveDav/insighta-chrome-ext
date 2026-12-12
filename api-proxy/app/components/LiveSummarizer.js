"use client";

import { useState } from "react";
import InsightaLogo from "./InsightaLogo";
import styles from "../page.module.css";

const MAX_CHARS = 10000;

const SAMPLES = [
  {
    id: "mv3",
    label: "Chrome MV3 & AI Proxies",
    text: `Modern browser extensions built on Chrome Manifest V3 shift persistent background pages to event-driven service workers, improving memory efficiency and security across the browser. However, integrating generative AI models directly inside client-side extensions introduces a critical challenge: any API key bundled into extension JavaScript can be extracted from the unpacked source or intercepted in browser DevTools.

A secure production pattern pairs a lightweight Chrome Extension with a dedicated serverless API proxy. Using chrome.scripting.executeScript, the extension extracts readable article text from the active tab while filtering out noisy layout elements like navigation menus, footers, scripts, and iframes. The cleaned payload is passed to the Background Service Worker, which sends it to a Next.js API route hosted on Vercel.

On the server, the proxy holds credentials strictly as environment variables, truncates oversized payloads to 10,000 characters to control latency and token usage, and enforces a structured JSON schema using Google Gemini 2.5 Flash. Finally, caching each summary by URL in chrome.storage.local allows returning visitors to view summaries instantaneously with zero redundant network requests.`,
  },
  {
    id: "perf",
    label: "Web Performance",
    text: `Core Web Vitals measure real-world user experience across loading performance, interactivity, and visual stability. Largest Contentful Paint (LCP) tracks when the main content becomes visible, Interaction to Next Paint (INP) evaluates responsiveness across all user interactions, and Cumulative Layout Shift (CLS) quantifies unexpected visual movement as assets load.

Engineering teams achieve durable speed gains by targeting the critical rendering path first: serving appropriately sized modern image formats, reserving explicit aspect-ratio dimensions to prevent layout shifts, eliminating render-blocking scripts, and caching API responses close to the user. Even small reductions in network payload size and main-thread JavaScript execution compound into noticeably smoother sessions on mid-tier mobile devices and constrained connections.`,
  },
];

export default function LiveSummarizer() {
  const [text, setText] = useState(SAMPLES[0].text);
  const [activeSample, setActiveSample] = useState(SAMPLES[0].id);
  const [status, setStatus] = useState("idle"); // idle | loading | result | error
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleSummarize = async () => {
    const trimmed = text.trim();
    if (!trimmed) {
      setError("Please paste some article text or pick a sample first.");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setError("");
    setCopied(false);

    try {
      const response = await fetch("/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: trimmed }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.error || `Server error (${response.status})`);
      }

      setResult(data);
      setStatus("result");
    } catch (err) {
      setError(err.message || "Failed to summarize content. Please try again.");
      setStatus("error");
    }
  };

  const handleCopy = async () => {
    if (!result) return;
    try {
      const formatted = `Key Insight:\n${result.insight}\n\nSummary:\n${result.summary
        .map((point) => `• ${point}`)
        .join("\n")}`;
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures on restricted contexts
    }
  };

  const handleSelectSample = (sample) => {
    setText(sample.text);
    setActiveSample(sample.id);
    setResult(null);
    setError("");
    setStatus("idle");
  };

  const handleClear = () => {
    setText("");
    setActiveSample(null);
    setResult(null);
    setError("");
    setStatus("idle");
  };

  const charCount = text.length;
  const isTruncated = charCount > MAX_CHARS;

  return (
    <div className={styles.playgroundGrid}>
      {/* Left: Input panel */}
      <div className={styles.inputPanel}>
        <div className={styles.panelHeader}>
          <div>
            <h3 className={styles.panelTitle}>Source Content</h3>
            <p className={styles.panelHint}>
              Paste your own article text or pick a preset below, then trigger
              summarization in the Side Panel preview.
            </p>
          </div>
        </div>

        <div className={styles.sampleRow}>
          <span className={styles.sampleLabel}>Presets:</span>
          {SAMPLES.map((sample) => (
            <button
              key={sample.id}
              type="button"
              className={
                activeSample === sample.id
                  ? styles.sampleChipActive
                  : styles.sampleChip
              }
              onClick={() => handleSelectSample(sample)}
            >
              {sample.label}
            </button>
          ))}
          <button
            type="button"
            className={styles.sampleChipMuted}
            onClick={handleClear}
          >
            Clear
          </button>
        </div>

        <textarea
          className={styles.textarea}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setActiveSample(null);
          }}
          placeholder="Paste webpage or article content here..."
          rows={11}
          aria-label="Article text to summarize"
        />

        <div className={styles.inputFooter}>
          <span
            className={
              isTruncated ? styles.charCounterWarn : styles.charCounter
            }
          >
            {charCount.toLocaleString()} / {MAX_CHARS.toLocaleString()} chars
            {isTruncated ? " (trimmed to 10,000 by proxy)" : ""}
          </span>
          <span className={styles.endpointBadge}>POST /api/summarize</span>
        </div>
      </div>

      {/* Right: Chrome Side Panel Simulation */}
      <div className={styles.sidePanelFrame}>
        <div className={styles.sidePanelTopBar}>
          <div className={styles.sidePanelDots}>
            <span />
            <span />
            <span />
          </div>
          <span className={styles.sidePanelLabel}>Chrome Side Panel Preview</span>
        </div>

        <div className={styles.sidePanelBody}>
          <div className={styles.extHeader}>
            <div className={styles.extLogoRow}>
              <InsightaLogo size={24} className={styles.brandMark} />
              <span className={styles.extName}>Insighta</span>
            </div>
            <p className={styles.extSubtitle}>AI-Powered Web Summaries</p>
          </div>

          {status === "idle" && (
            <div className={styles.extEmptyState}>
              <p className={styles.extEmptyText}>
                Click <strong>Summarize this page</strong> below to send the
                source content to the live Gemini 2.5 Flash proxy.
              </p>
              <button
                type="button"
                className={styles.extActionBtn}
                onClick={handleSummarize}
              >
                Summarize this page
              </button>
            </div>
          )}

          {status === "loading" && (
            <div className={styles.extStateCard}>
              <div className={styles.spinner} />
              <p className={styles.extStateText}>Analyzing page content...</p>
              <div className={styles.progressBar}>
                <div className={styles.progressFill} />
              </div>
            </div>
          )}

          {status === "error" && (
            <div className={styles.extStateCard}>
              <div className={styles.errorIcon} aria-hidden="true">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
              </div>
              <p className={styles.errorText}>{error}</p>
              <button
                type="button"
                className={styles.secondaryBtnSmall}
                onClick={handleSummarize}
              >
                Retry
              </button>
            </div>
          )}

          {status === "result" && result && (
            <div className={styles.extResult}>
              <div className={styles.extResultHeader}>
                <span className={styles.readingTime}>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  {result.readingTime} min read
                </span>
                <div className={styles.extHeaderActions}>
                  <button
                    type="button"
                    className={styles.iconBtn}
                    onClick={handleCopy}
                    title="Copy to clipboard"
                    aria-label="Copy summary to clipboard"
                  >
                    {copied ? (
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="2"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    ) : (
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                      </svg>
                    )}
                  </button>
                  <span className={styles.aiBadge}>AI Generated</span>
                </div>
              </div>

              <div className={`${styles.extCard} ${styles.insightCard}`}>
                <h4 className={styles.extCardTitle}>Key Insight</h4>
                <p className={styles.insightText}>{result.insight}</p>
              </div>

              <div className={styles.extCard}>
                <h4 className={styles.extCardTitle}>Summary</h4>
                <ul className={styles.summaryList}>
                  {Array.isArray(result.summary) &&
                    result.summary.map((point, index) => (
                      <li key={index}>{point}</li>
                    ))}
                </ul>
              </div>

              <button
                type="button"
                className={styles.secondaryBtnFull}
                onClick={handleSummarize}
              >
                Re-summarize Content
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
