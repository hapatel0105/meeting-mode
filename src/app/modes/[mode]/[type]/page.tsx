"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Shuffle, Bookmark, Share, CheckCircle2 } from "lucide-react";
import { samplePrompts, Prompt, PromptMode, PromptType } from "@/data/prompts";

export default function PromptDisplayPage() {
  const params = useParams();
  const modeParam = params.mode as string;
  const typeParam = params.type as string; // 'quick' or 'deep'

  const modeMap: Record<string, PromptMode> = {
    presence: "Presence",
    connection: "Connection",
    direction: "Direction",
    design: "Design"
  };

  const typeMap: Record<string, PromptType> = {
    quick: "Quick Check",
    deep: "Deeper Conversation"
  };

  const currentMode = modeMap[modeParam];
  const currentType = typeMap[typeParam];

  const [availablePrompts, setAvailablePrompts] = useState<Prompt[]>([]);
  const [currentPrompt, setCurrentPrompt] = useState<Prompt | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const [showCopied, setShowCopied] = useState(false);

  useEffect(() => {
    // In a real app, we'd fetch this from API. For now, use sample data.
    // Admin features might update localStorage, so we can try to read from there later.
    const allPrompts = [...samplePrompts];
    try {
      const localPrompts = localStorage.getItem("meeting_mode_prompts");
      if (localPrompts) {
        const parsed = JSON.parse(localPrompts);
        if (Array.isArray(parsed) && parsed.length > 0) {
          allPrompts.push(...parsed); // Not strictly replacing, just a quick merge for MVP
        }
      }
    } catch (e) {
      console.error(e);
    }

    const filtered = allPrompts.filter(p => p.mode === currentMode && p.type === currentType);
    setAvailablePrompts(filtered);
    
    if (filtered.length > 0) {
      setCurrentPrompt(filtered[Math.floor(Math.random() * filtered.length)]);
    }
  }, [currentMode, currentType]);

  useEffect(() => {
    if (currentPrompt) {
      // Check if saved
      try {
        const saved = JSON.parse(localStorage.getItem("saved_prompts") || "[]");
        setIsSaved(saved.some((p: Prompt) => p.id === currentPrompt.id));
      } catch (e) {}
    }
  }, [currentPrompt]);

  const handleShuffle = () => {
    if (availablePrompts.length <= 1) return;
    let nextPrompt;
    do {
      nextPrompt = availablePrompts[Math.floor(Math.random() * availablePrompts.length)];
    } while (nextPrompt.id === currentPrompt?.id && availablePrompts.length > 1);
    setCurrentPrompt(nextPrompt);
  };

  const handleSave = () => {
    if (!currentPrompt) return;
    try {
      const saved = JSON.parse(localStorage.getItem("saved_prompts") || "[]");
      if (isSaved) {
        const newSaved = saved.filter((p: Prompt) => p.id !== currentPrompt.id);
        localStorage.setItem("saved_prompts", JSON.stringify(newSaved));
        setIsSaved(false);
      } else {
        saved.push(currentPrompt);
        localStorage.setItem("saved_prompts", JSON.stringify(saved));
        setIsSaved(true);
      }
    } catch (e) {}
  };

  const handleShare = () => {
    if (!currentPrompt) return;
    navigator.clipboard.writeText(currentPrompt.text);
    setShowCopied(true);
    setTimeout(() => setShowCopied(false), 2000);
  };

  if (!currentPrompt) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center py-20 px-8 bg-background">
        <Link href={`/modes/${modeParam}`} className="text-brand-secondary hover:underline">
          ← Back
        </Link>
        <p className="mt-8 text-xl text-brand-secondary">No prompts found for this category.</p>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center py-12 px-6 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-[20%] left-[50%] -translate-x-1/2 w-[600px] h-[600px] bg-brand-accent rounded-full blur-[120px] opacity-20 -z-10" />
      
      <div className="w-full max-w-4xl flex justify-between items-center mb-16">
        <Link href={`/modes/${modeParam}`} className="text-sm font-medium text-brand-secondary hover:text-brand-primary transition-colors">
          ← Back to selection
        </Link>
        <div className="text-sm font-medium text-brand-secondary uppercase tracking-widest">
          {currentMode} • {currentType}
        </div>
        <div className="w-16" /> {/* Spacer */}
      </div>

      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-3xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPrompt.id}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="w-full bg-white p-12 md:p-20 rounded-[2.5rem] shadow-2xl shadow-brand-primary/5 border border-brand-border text-center relative"
          >
            <h2 className="text-3xl md:text-5xl leading-tight font-light text-brand-primary">
              "{currentPrompt.text}"
            </h2>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center gap-6 mt-16">
          <button
            onClick={(e) => { e.preventDefault(); }}
            className="flex flex-col items-center gap-2 group focus:outline-none relative"
            title="Coming soon"
          >
            <div className="absolute -top-10 opacity-0 group-hover:opacity-100 transition-opacity bg-brand-primary text-white text-xs py-1 px-2 rounded pointer-events-none whitespace-nowrap">
              Coming soon
            </div>
            <div className="w-14 h-14 rounded-full bg-white border border-brand-border flex items-center justify-center text-brand-primary/50 shadow-sm transition-all cursor-not-allowed">
              <Shuffle className="w-5 h-5 text-brand-primary/50" />
            </div>
            <span className="text-xs font-medium text-brand-secondary/50 uppercase tracking-wider cursor-not-allowed">Shuffle</span>
          </button>
          
          <button
            onClick={(e) => { e.preventDefault(); }}
            className="flex flex-col items-center gap-2 group focus:outline-none relative"
            title="Coming soon"
          >
            <div className="absolute -top-10 opacity-0 group-hover:opacity-100 transition-opacity bg-brand-primary text-white text-xs py-1 px-2 rounded pointer-events-none whitespace-nowrap">
              Coming soon
            </div>
            <div className="w-14 h-14 rounded-full bg-white border border-brand-border flex items-center justify-center text-brand-primary/50 shadow-sm transition-all cursor-not-allowed">
              <Bookmark className="w-5 h-5 text-brand-primary/50" fill="none" />
            </div>
            <span className="text-xs font-medium text-brand-secondary/50 uppercase tracking-wider cursor-not-allowed">
              Save
            </span>
          </button>
          
          <button
            onClick={(e) => { e.preventDefault(); }}
            className="flex flex-col items-center gap-2 group focus:outline-none relative"
            title="Coming soon"
          >
            <div className="absolute -top-10 opacity-0 group-hover:opacity-100 transition-opacity bg-brand-primary text-white text-xs py-1 px-2 rounded pointer-events-none whitespace-nowrap">
              Coming soon
            </div>
            <div className="w-14 h-14 rounded-full bg-white border border-brand-border flex items-center justify-center text-brand-primary/50 shadow-sm transition-all cursor-not-allowed">
              <Share className="w-5 h-5 text-brand-primary/50" />
            </div>
            <span className="text-xs font-medium text-brand-secondary/50 uppercase tracking-wider cursor-not-allowed">
              Share
            </span>
          </button>
        </div>
      </div>
    </main>
  );
}
