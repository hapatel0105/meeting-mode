"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { BookmarkMinus } from "lucide-react";
import { Prompt } from "@/data/prompts";

export default function SavedPromptsPage() {
  const [savedPrompts, setSavedPrompts] = useState<Prompt[]>([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("saved_prompts") || "[]");
      setSavedPrompts(saved);
    } catch (e) {}
  }, []);

  const handleRemove = (id: string) => {
    const newSaved = savedPrompts.filter(p => p.id !== id);
    setSavedPrompts(newSaved);
    localStorage.setItem("saved_prompts", JSON.stringify(newSaved));
  };

  return (
    <main className="flex min-h-screen flex-col items-center py-20 px-8 bg-background">
      <div className="max-w-4xl w-full">
        <header className="mb-16">
          <Link href="/" className="inline-block mb-8 text-sm font-medium text-brand-secondary hover:text-brand-primary transition-colors">
            ← Back Home
          </Link>
          <h1 className="text-4xl md:text-5xl font-light text-brand-primary tracking-tight mb-4">
            Saved Reflections
          </h1>
          <p className="text-lg text-brand-secondary">
            Your personal collection of meaningful questions.
          </p>
        </header>

        {savedPrompts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-brand-border">
            <p className="text-brand-secondary mb-6">You haven't saved any reflections yet.</p>
            <Link 
              href="/modes"
              className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white transition-all bg-brand-primary rounded-full hover:bg-brand-primary/90"
            >
              Explore Modes
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {savedPrompts.map((prompt, index) => (
              <motion.div
                key={prompt.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-white p-8 rounded-3xl border border-brand-border shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-semibold text-brand-secondary uppercase tracking-wider">
                      {prompt.mode} • {prompt.type}
                    </span>
                    <button 
                      onClick={() => handleRemove(prompt.id)}
                      className="text-brand-secondary/50 hover:text-red-500 transition-colors"
                      title="Remove saved prompt"
                    >
                      <BookmarkMinus className="w-5 h-5" />
                    </button>
                  </div>
                  <p className="text-xl font-medium text-brand-primary leading-relaxed">
                    "{prompt.text}"
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
