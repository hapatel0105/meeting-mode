"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { Clock, MessageCircleHeart } from "lucide-react";

export default function ModeSelectionPage() {
  const params = useParams();
  const mode = params.mode as string;
  
  const modeTitles: Record<string, string> = {
    presence: "Presence",
    connection: "Connection",
    direction: "Direction",
    design: "Design"
  };

  const title = modeTitles[mode] || "Reflection";

  return (
    <main className="flex min-h-screen flex-col items-center py-20 px-8 bg-background">
      <div className="max-w-3xl w-full">
        <header className="mb-16 text-center">
          <Link href="/modes" className="inline-block mb-8 text-sm font-medium text-brand-secondary hover:text-brand-primary transition-colors">
            ← Back to Modes
          </Link>
          <h1 className="text-4xl md:text-5xl font-light text-brand-primary tracking-tight mb-4">
            {title}
          </h1>
          <p className="text-lg text-brand-secondary">
            How would you like to reflect on this today?
          </p>
        </header>

        <div className="flex flex-col md:flex-row gap-6 justify-center">
          {/* Quick Check Card */}
          <Link href={`/modes/${mode}/quick`} className="flex-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="h-full bg-white p-10 rounded-3xl border border-brand-border shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 rounded-full bg-brand-accent flex items-center justify-center mb-6 group-hover:bg-brand-primary transition-colors duration-300">
                <Clock className="w-8 h-8 text-brand-primary group-hover:text-white transition-colors duration-300" />
              </div>
              <h2 className="text-2xl font-semibold text-brand-primary mb-3">Quick Check</h2>
              <p className="text-brand-secondary">
                A short, focused reflection to anchor yourself before stepping into the next moment.
              </p>
            </motion.div>
          </Link>

          {/* Deeper Conversation Card */}
          <Link href={`/modes/${mode}/deep`} className="flex-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="h-full bg-white p-10 rounded-3xl border border-brand-border shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 rounded-full bg-brand-accent flex items-center justify-center mb-6 group-hover:bg-brand-primary transition-colors duration-300">
                <MessageCircleHeart className="w-8 h-8 text-brand-primary group-hover:text-white transition-colors duration-300" />
              </div>
              <h2 className="text-2xl font-semibold text-brand-primary mb-3">Deeper Conversation</h2>
              <p className="text-brand-secondary">
                A profound discussion prompt designed to uncover insights and build meaningful connection.
              </p>
            </motion.div>
          </Link>
        </div>
      </div>
    </main>
  );
}
