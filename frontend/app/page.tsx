"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import "katex/dist/katex.min.css";
import ThemeToggle from "@/components/ThemeToggle";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

type Analysis = {
  score: number;
  market_potential: string;
  target_customers: string;
  competitors: string;
  revenue_model: string;
  risks: string;
  go_to_market: string;
};

export default function Home() {
  const [idea, setIdea] = useState<string>("");
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [pitch, setPitch] = useState<string>("");
  const [market, setMarket] = useState<string>("");
  const [error, setError] = useState<string>("");

  const [loadingAnalysis, setLoadingAnalysis] = useState(false);
  const [loadingPitch, setLoadingPitch] = useState(false);
  const [loadingMarket, setLoadingMarket] = useState(false);

  // -----------------------------
  // Validate Startup Idea
  // -----------------------------
  const validateIdea = async () => {
    if (!idea.trim()) return;

    setLoadingAnalysis(true);
    setError("");

    try {
      const res = await fetch(`${API_URL}/analyze`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ idea })
      });

      if (!res.ok) throw new Error("API Error");

      const data: Analysis = await res.json();
      setAnalysis(data);
    } catch (err) {
      console.error(err);
      setError("Failed to analyze idea. Please try again.");
    } finally {
      setLoadingAnalysis(false);
    }
  };

  // -----------------------------
  // Generate Pitch
  // -----------------------------
  const generatePitch = async () => {
    if (!idea.trim()) return;

    setLoadingPitch(true);
    setError("");

    try {
      const res = await fetch(`${API_URL}/pitch`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ idea })
      });

      if (!res.ok) throw new Error("API Error");

      const data = await res.json();
      setPitch(data.pitch);
    } catch (err) {
      console.error(err);
      setError("Failed to generate pitch. Please try again.");
    } finally {
      setLoadingPitch(false);
    }
  };

  // -----------------------------
  // Estimate Market
  // -----------------------------
  const estimateMarket = async () => {
    if (!idea.trim()) return;

    setLoadingMarket(true);
    setError("");

    try {
      const res = await fetch(`${API_URL}/market`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ idea })
      });

      if (!res.ok) throw new Error("API Error");

      const data = await res.json();
      setMarket(data.market);
    } catch (err) {
      console.error(err);
      setError("Failed to estimate market size. Please try again.");
    } finally {
      setLoadingMarket(false);
    }
  };

  // -----------------------------
  // Copy Pitch
  // -----------------------------
  const copyPitch = () => {
    if (!pitch) return;

    navigator.clipboard.writeText(pitch);
  };

  // -----------------------------
  // Export Investor PDF
  // -----------------------------
  const exportPDF = async () => {
    const element = document.getElementById("report");

    if (!element) return;

    try {
      const html2pdf = (await import("html2pdf.js")).default;

      // Temporarily show the hidden report so html2canvas can capture it
      element.classList.remove("hidden");

      const options = {
        margin: 10,
        filename: "AI_Startup_Report.pdf",
        image: { type: "jpeg" as const, quality: 1 },
        html2canvas: {
          scale: 2,
          backgroundColor: "#ffffff"
        },
        jsPDF: {
          unit: "mm" as const,
          format: "a4" as const,
          orientation: "portrait" as const
        }
      };

      await html2pdf().set(options).from(element).save();

      element.classList.add("hidden");
    } catch (err) {
      console.error(err);
      element.classList.add("hidden");
      setError("Failed to generate PDF. Please try again.");
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center px-6 py-10">

      {/* HEADER */}
      <div className="w-full max-w-5xl flex justify-between items-center mb-10">
        <h1 className="text-3xl font-bold">
          🚀 AI Startup Idea Validator
        </h1>

        <ThemeToggle />
      </div>

      {/* IDEA INPUT */}
      <div className="w-full max-w-3xl p-8 rounded-xl border border-gray-200 dark:border-gray-700 shadow bg-white/60 dark:bg-gray-800/60 backdrop-blur">

        <h2 className="text-xl font-semibold mb-4">
          Validate your startup idea
        </h2>

        <textarea
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder="Example: AI tool that converts product descriptions into UI designs..."
          className="w-full h-36 p-4 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400"
        />

        <button
          onClick={validateIdea}
          className="mt-5 w-full py-3 rounded-lg bg-purple-600 text-white"
        >
          {loadingAnalysis ? "Analyzing..." : "Validate Idea"}
        </button>

        {error && (
          <p className="mt-3 text-sm text-red-600 dark:text-red-400">{error}</p>
        )}
      </div>

      {/* RESULT DASHBOARD */}
      {analysis && (
        <div className="mt-10 w-full max-w-5xl space-y-6">

          {/* SCORE */}
          <div className="p-6 bg-purple-600 text-white text-center rounded-xl text-xl font-bold">
            Startup Score: {analysis.score}/10
          </div>

          {/* GRID */}
          <div className="grid md:grid-cols-2 gap-6">

            <Card title="Market Potential" text={analysis.market_potential} />
            <Card title="Target Customers" text={analysis.target_customers} />
            <Card title="Competitors" text={analysis.competitors} />
            <Card title="Revenue Model" text={analysis.revenue_model} />
            <Card title="Risks" text={analysis.risks} />
            <Card title="Go To Market" text={analysis.go_to_market} />

          </div>

          {/* ACTION BUTTONS */}
          <div className="flex flex-wrap gap-4">

            <button
              onClick={generatePitch}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg"
            >
              {loadingPitch ? "Generating..." : "Generate Startup Pitch"}
            </button>

            <button
              onClick={estimateMarket}
              className="px-6 py-3 bg-green-600 text-white rounded-lg"
            >
              {loadingMarket ? "Estimating..." : "Estimate Market Size"}
            </button>

            <button
              onClick={exportPDF}
              className="px-6 py-3 bg-black text-white rounded-lg"
            >
              Download AI Startup Report
            </button>

          </div>

          {/* PITCH */}
          {pitch && (
            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-xl bg-white/60 dark:bg-gray-800/60 backdrop-blur">

              <div className="flex justify-between items-center mb-3">
                <h3 className="font-semibold">Startup Pitch</h3>

                <button
                  onClick={copyPitch}
                  className="text-sm px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded"
                >
                  Copy
                </button>
              </div>

              <div className="text-sm prose prose-sm dark:prose-invert max-w-none">
                <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>
                  {pitch}
                </ReactMarkdown>
              </div>

            </div>
          )}

          {/* MARKET */}
          {market && (
            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-xl bg-white/60 dark:bg-gray-800/60 backdrop-blur">

              <h3 className="font-semibold mb-2">
                Market Size Estimate
              </h3>

              <div className="text-sm prose prose-sm dark:prose-invert max-w-none">
                <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>
                  {market}
                </ReactMarkdown>
              </div>

            </div>
          )}

        </div>
      )}

      {/* PDF REPORT TEMPLATE */}
      <div
        id="report"
        className="hidden"
        style={{
          padding: "40px",
          background: "#ffffff",
          color: "#111827",
          fontFamily: "Arial"
        }}
      >

        <h1 style={{ fontSize: "28px", marginBottom: "20px" }}>
          AI Startup Evaluation Report
        </h1>

        <h2>Startup Idea</h2>
        <p>{idea}</p>

        {analysis && (
          <>
            <h2>Startup Score</h2>
            <p>{analysis.score} / 10</p>

            <h2>Market Potential</h2>
            <p>{analysis.market_potential}</p>

            <h2>Target Customers</h2>
            <p>{analysis.target_customers}</p>

            <h2>Competitors</h2>
            <p>{analysis.competitors}</p>

            <h2>Revenue Model</h2>
            <p>{analysis.revenue_model}</p>

            <h2>Risks</h2>
            <p>{analysis.risks}</p>

            <h2>Go To Market</h2>
            <p>{analysis.go_to_market}</p>
          </>
        )}

        {pitch && (
          <>
            <h2>Startup Pitch</h2>
            <p>{pitch}</p>
          </>
        )}

        {market && (
          <>
            <h2>Market Size</h2>
            <p>{market}</p>
          </>
        )}

      </div>

    </main>
  );
}

function Card({ title, text }: { title: string; text: string }) {
  return (
    <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-xl bg-white/60 dark:bg-gray-800/60 backdrop-blur">
      <h3 className="font-semibold mb-2">{title}</h3>
      <p className="text-sm whitespace-pre-line">{text}</p>
    </div>
  );
}