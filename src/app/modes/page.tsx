"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const modes = [
  {
    id: "presence",
    title: "Presence",
    subtitle: "Leadership of Self",
    question: "How do I show up?",
    color: "bg-[#F3F4F6]",
    textColor: "text-[#1F2937]"
  },
  {
    id: "connection",
    title: "Connection",
    subtitle: "Leadership of Others",
    question: "How do we relate?",
    color: "bg-[#F3F4F6]",
    textColor: "text-[#1F2937]"
  },
  {
    id: "direction",
    title: "Direction",
    subtitle: "Leadership of Organization",
    question: "How do we move?",
    color: "bg-[#F3F4F6]",
    textColor: "text-[#1F2937]"
  },
  {
    id: "design",
    title: "Design",
    subtitle: "Intentional Leadership Action",
    question: "What are we intentionally creating?",
    color: "bg-[#F3F4F6]",
    textColor: "text-[#1F2937]"
  }
];

export default function ModesPage() {
  return (
    <main className="flex min-h-screen flex-col items-center py-20 px-8 bg-background">
      <div className="max-w-4xl w-full">
        <header className="mb-16 text-center">
          <Link href="/" className="inline-block mb-8 text-sm font-medium text-brand-secondary hover:text-brand-primary transition-colors">
            ← Back Home
          </Link>
          <h1 className="text-4xl md:text-5xl font-light text-brand-primary tracking-tight mb-4">
            Select a Mode
          </h1>
          <p className="text-lg text-brand-secondary">
            Choose a focus area for your reflection today.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {modes.map((mode, index) => (
            <Link key={mode.id} href={`/modes/${mode.id}`}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`relative overflow-hidden group cursor-pointer p-8 rounded-3xl ${mode.color} border border-brand-border transition-all duration-300 hover:shadow-xl`}
              >
                <div className="flex flex-col h-full justify-between min-h-[200px]">
                  <div>
                    <h2 className={`text-2xl font-semibold mb-2 ${mode.textColor}`}>
                      {mode.title}
                    </h2>
                    <p className="text-sm font-medium text-brand-secondary/80 uppercase tracking-wider mb-6">
                      {mode.subtitle}
                    </p>
                  </div>
                  <p className={`text-lg italic font-light ${mode.textColor}/80`}>
                    "{mode.question}"
                  </p>
                </div>
                
                {/* Decorative element */}
                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/20 rounded-full blur-2xl group-hover:bg-white/30 transition-all duration-300" />
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
