/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { motion, AnimatePresence } from "motion/react";
import { Rocket, Lightbulb, Sparkles, Loader2, ArrowRight, RefreshCw, Target, Zap } from "lucide-react";

// Initialize Gemini AI
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

interface StartupIdea {
  name: string;
  tagline: string;
  problem: string;
  solution: string;
  targetMarket: string;
  revenueModel: string;
  keyFeatures: string[];
}

export default function App() {
  const [industry, setIndustry] = useState('');
  const [loading, setLoading] = useState(false);
  const [idea, setIdea] = useState<StartupIdea | null>(null);
  const [error, setError] = useState<string | null>(null);

  const generateIdea = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Generate a unique and innovative startup idea for the ${industry || 'any'} industry. Provide details in JSON format.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "Catchy startup name" },
              tagline: { type: Type.STRING, description: "Short, punchy tagline" },
              problem: { type: Type.STRING, description: "The core problem being solved" },
              solution: { type: Type.STRING, description: "The innovative solution" },
              targetMarket: { type: Type.STRING, description: "Who is this for?" },
              revenueModel: { type: Type.STRING, description: "How will it make money?" },
              keyFeatures: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "3-4 key features"
              }
            },
            required: ["name", "tagline", "problem", "solution", "targetMarket", "revenueModel", "keyFeatures"]
          }
        }
      });

      const text = response.text;
      if (text) {
        setIdea(JSON.parse(text));
      }
    } catch (err) {
      console.error("Generation error:", err);
      setError("Failed to generate idea. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <Rocket className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">IdeaSpark AI</span>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight text-slate-900"
          >
            Your Next Big Thing <br />
            <span className="text-indigo-600">Starts Here.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600 max-w-2xl mx-auto"
          >
            Stuck in a creative rut? Use AI to brainstorm innovative startup ideas, 
            complete with business models and target markets.
          </motion.p>
        </div>

        {/* Input Section */}
        <div className="max-w-xl mx-auto mb-16">
          <div className="relative group">
            <input
              type="text"
              placeholder="Enter an industry (e.g., AI, Fintech, Health)..."
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="w-full px-6 py-4 bg-white border-2 border-slate-200 rounded-2xl text-lg focus:outline-none focus:border-indigo-500 transition-all shadow-sm group-hover:shadow-md"
              onKeyDown={(e) => e.key === 'Enter' && generateIdea()}
            />
            <button
              onClick={generateIdea}
              disabled={loading}
              className="absolute right-2 top-2 bottom-2 px-6 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Generate
                </>
              )}
            </button>
          </div>
          <p className="mt-3 text-sm text-slate-500 text-center">
            Leave blank for a random industry
          </p>
        </div>

        {/* Error Message */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-xl mx-auto mb-8 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-center"
            >
              {error}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Result Section */}
        <AnimatePresence mode="wait">
          {idea && !loading ? (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            >
              {/* Main Info Card */}
              <div className="lg:col-span-2 space-y-8">
                <div className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h2 className="text-3xl font-bold text-slate-900 mb-2">{idea.name}</h2>
                      <p className="text-indigo-600 font-medium text-lg italic">"{idea.tagline}"</p>
                    </div>
                    <div className="p-3 bg-indigo-50 rounded-2xl">
                      <Lightbulb className="w-8 h-8 text-indigo-600" />
                    </div>
                  </div>

                  <div className="space-y-8">
                    <section>
                      <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-400 mb-3">
                        <Target className="w-4 h-4" /> The Problem
                      </h3>
                      <p className="text-slate-700 leading-relaxed text-lg">
                        {idea.problem}
                      </p>
                    </section>

                    <section>
                      <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-400 mb-3">
                        <Zap className="w-4 h-4" /> The Solution
                      </h3>
                      <p className="text-slate-700 leading-relaxed text-lg">
                        {idea.solution}
                      </p>
                    </section>
                  </div>
                </div>

                <div className="bg-indigo-900 text-white p-8 rounded-3xl shadow-xl">
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-indigo-300" /> Key Features
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {idea.keyFeatures.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3 bg-white/10 p-4 rounded-2xl border border-white/10">
                        <div className="mt-1 bg-indigo-400/20 p-1 rounded-full">
                          <ArrowRight className="w-3 h-3 text-indigo-300" />
                        </div>
                        <span className="text-indigo-50 font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar Info */}
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-lg shadow-slate-200/50">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4">Target Market</h3>
                  <p className="text-slate-800 font-semibold text-lg">{idea.targetMarket}</p>
                </div>

                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-lg shadow-slate-200/50">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4">Revenue Model</h3>
                  <p className="text-slate-800 font-semibold text-lg">{idea.revenueModel}</p>
                </div>

                <button
                  onClick={generateIdea}
                  className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-3 group"
                >
                  <RefreshCw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
                  Generate Another
                </button>
              </div>
            </motion.div>
          ) : loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20"
            >
              <div className="relative">
                <div className="w-20 h-20 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
                <Rocket className="w-8 h-8 text-indigo-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              </div>
              <p className="mt-6 text-slate-500 font-medium animate-pulse">
                Analyzing market trends and brainstorming...
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 border-2 border-dashed border-slate-200 rounded-3xl"
            >
              <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Ready to innovate?</h3>
              <p className="text-slate-500">Enter an industry above to generate your first idea.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="max-w-5xl mx-auto px-4 py-12 border-t border-slate-200 text-center text-slate-500 text-sm">
        <p>© 2026 IdeaSpark AI. Powered by Gemini.</p>
      </footer>
    </div>
  );
}
