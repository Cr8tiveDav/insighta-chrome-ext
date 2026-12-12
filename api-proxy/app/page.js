import InsightaLogo from "./components/InsightaLogo";
import LiveSummarizer from "./components/LiveSummarizer";
import Navbar from "./components/Navbar";
import styles from "./page.module.css";

const REPO_URL = "https://github.com/Cr8tiveDav/insighta-chrome-ext";

const FEATURES = [
  {
    title: "Native Chrome Side Panel",
    description:
      "Built on Chrome's Side Panel API so you can read AI takeaways alongside the original webpage without losing scroll position or switching tabs.",
  },
  {
    title: "Structured Gemini 2.5 Flash Output",
    description:
      "Enforces a strict JSON response schema through the @google/generative-ai SDK to guarantee a key insight, 3–5 bullet points, and reading time.",
  },
  {
    title: "Per-URL Local Caching",
    description:
      "Checks chrome.storage.local before every network request, returning cached summaries instantaneously while eliminating duplicate API calls.",
  },
  {
    title: "Heuristic DOM Extraction",
    description:
      "Clones and cleans the active document via chrome.scripting.executeScript, stripping scripts, styles, navbars, footers, and iframes.",
  },
  {
    title: "Secure Serverless Proxy",
    description:
      "Keeps Gemini credentials strictly inside Vercel environment variables and truncates extracted text to 10,000 characters for data minimization.",
  },
  {
    title: "XSS-Safe Rendering",
    description:
      "Renders all AI-generated responses using textContent and programmatic DOM element creation instead of innerHTML.",
  },
];

const ARCHITECTURE_STEPS = [
  {
    step: "01",
    label: "DOM Extraction",
    detail:
      "Heuristic content script filters out navigation, footers, scripts, and iframes from the active tab.",
  },
  {
    step: "02",
    label: "Local Cache Check",
    detail:
      "Side Panel checks chrome.storage.local by tab URL to return instant cached results when available.",
  },
  {
    step: "03",
    label: "Background Worker",
    detail:
      "Manifest V3 service worker handles asynchronous message passing and posts payloads to Vercel.",
  },
  {
    step: "04",
    label: "Next.js Proxy → Gemini",
    detail:
      "Serverless /api/summarize route truncates text, calls Gemini 2.5 Flash with JSON schema enforcement, and returns structured JSON.",
  },
];

const INSTALL_STEPS = [
  {
    step: "1",
    title: "Clone the repository",
    code: "git clone https://github.com/Cr8tiveDav/insighta-chrome-ext.git",
    note: "The extension is pre-configured to use this live Vercel proxy—no local server setup required.",
  },
  {
    step: "2",
    title: "Open Chrome Extensions",
    code: "chrome://extensions/",
    note: "Enable Developer mode using the toggle in the top-right corner of Chrome.",
  },
  {
    step: "3",
    title: "Load Unpacked",
    code: "Select the extension/ folder",
    note: "Pin Insighta from the toolbar puzzle menu, open any article, and click Summarize this page.",
  },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <Navbar />

      <main className={styles.main}>
        {/* Hero */}
        <section className={styles.hero}>
          <div className={styles.heroKicker}>
            <InsightaLogo size={22} className={styles.brandMark} />
            <span className={styles.kickerBrand}>Insighta</span>
            <span className={styles.kickerSlash} aria-hidden="true">
              /
            </span>
            <span className={styles.kickerTag}>Chrome Extension</span>
          </div>

          <h1 className={styles.heroTitle}>
            Distill any webpage into{" "}
            <span className={styles.gradientText}>instant insights</span>
          </h1>

          <p className={styles.heroSubtitle}>
            Insighta scrapes readable content from your active Chrome tab, sends
            it through this secure serverless proxy to Google Gemini, and renders
            structured summaries right inside Chrome&apos;s Side Panel.
          </p>

          <div className={styles.heroActions}>
            <a href="#demo" className={styles.primaryBtn}>
              Try Live Demo
            </a>
            <a href="#install" className={styles.secondaryBtn}>
              Install Extension
            </a>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ghostBtn}
            >
              View on GitHub ↗
            </a>
          </div>

          <div className={styles.heroMeta}>
            <span>Zero client-side API keys</span>
            <span>•</span>
            <span>Per-URL local caching</span>
            <span>•</span>
            <span>JSON schema enforced</span>
          </div>
        </section>

        {/* Interactive Live Demo */}
        <section id="demo" className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Live Interactive Preview</span>
            <h2 className={styles.sectionTitle}>Test the Summarizer Proxy</h2>
            <p className={styles.sectionDescription}>
              This interactive preview runs directly against the same{" "}
              <code>/api/summarize</code> endpoint powering the Insighta Chrome
              Extension.
            </p>
          </div>

          <LiveSummarizer />
        </section>

        {/* Features */}
        <section id="features" className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Capabilities</span>
            <h2 className={styles.sectionTitle}>
              Engineered for speed &amp; security
            </h2>
            <p className={styles.sectionDescription}>
              Lightweight vanilla JavaScript in the browser paired with a
              hardened Next.js backend on Vercel.
            </p>
          </div>

          <div className={styles.featureGrid}>
            {FEATURES.map((feature) => (
              <article key={feature.title} className={styles.featureCard}>
                <h3 className={styles.featureTitle}>{feature.title}</h3>
                <p className={styles.featureDesc}>{feature.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Architecture */}
        <section id="architecture" className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>System Design</span>
            <h2 className={styles.sectionTitle}>How Insighta works</h2>
            <p className={styles.sectionDescription}>
              A clean client-server architecture that keeps credentials off the
              client while minimizing latency and token usage.
            </p>
          </div>

          <div className={styles.archGrid}>
            {ARCHITECTURE_STEPS.map((item) => (
              <div key={item.step} className={styles.archCard}>
                <span className={styles.archNumber}>{item.step}</span>
                <h3 className={styles.archTitle}>{item.label}</h3>
                <p className={styles.archDetail}>{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Installation */}
        <section id="install" className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Get Started</span>
            <h2 className={styles.sectionTitle}>
              Install Insighta in under a minute
            </h2>
            <p className={styles.sectionDescription}>
              Load the unpacked Chrome Extension directly from GitHub—it
              connects automatically to this hosted API proxy.
            </p>
          </div>

          <div className={styles.installGrid}>
            {INSTALL_STEPS.map((item) => (
              <div key={item.step} className={styles.installCard}>
                <div className={styles.installStepBadge}>Step {item.step}</div>
                <h3 className={styles.installTitle}>{item.title}</h3>
                <pre className={styles.codeBlock}>
                  <code>{item.code}</code>
                </pre>
                <p className={styles.installNote}>{item.note}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerBrand}>
            <InsightaLogo size={20} className={styles.brandMark} />
            <span>Insighta — AI Web Summarizer</span>
          </div>
          <div className={styles.footerMeta}>
            <span>API Proxy: /api/summarize</span>
            <span>•</span>
            <a href={REPO_URL} target="_blank" rel="noopener noreferrer">
              GitHub Repository
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
