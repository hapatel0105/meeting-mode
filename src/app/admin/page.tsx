"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Plus, Edit2, Trash2 } from "lucide-react";
import { samplePrompts, Prompt, PromptMode, PromptType } from "@/data/prompts";

export default function AdminPage() {
  const [prompts, setPrompts] = useState<Prompt[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentPrompt, setCurrentPrompt] = useState<Partial<Prompt>>({});
  
  const [filterMode, setFilterMode] = useState<string>("All");
  const [filterType, setFilterType] = useState<string>("All");

  useEffect(() => {
    // Load from local storage or fallback to samples
    const local = localStorage.getItem("meeting_mode_prompts");
    if (local) {
      setPrompts(JSON.parse(local));
    } else {
      setPrompts(samplePrompts);
      localStorage.setItem("meeting_mode_prompts", JSON.stringify(samplePrompts));
    }
  }, []);

  const savePrompts = (newPrompts: Prompt[]) => {
    setPrompts(newPrompts);
    localStorage.setItem("meeting_mode_prompts", JSON.stringify(newPrompts));
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this prompt?")) {
      savePrompts(prompts.filter(p => p.id !== id));
    }
  };

  const handleEdit = (prompt: Prompt) => {
    setCurrentPrompt(prompt);
    setIsEditing(true);
  };

  const handleAddNew = () => {
    setCurrentPrompt({
      id: Math.random().toString(36).substring(7),
      mode: "Presence",
      type: "Quick Check",
      text: ""
    });
    setIsEditing(true);
  };

  const handleSavePrompt = () => {
    if (!currentPrompt.text || !currentPrompt.mode || !currentPrompt.type) return;
    
    let newPrompts;
    const existingIndex = prompts.findIndex(p => p.id === currentPrompt.id);
    
    if (existingIndex >= 0) {
      newPrompts = [...prompts];
      newPrompts[existingIndex] = currentPrompt as Prompt;
    } else {
      newPrompts = [...prompts, currentPrompt as Prompt];
    }
    
    savePrompts(newPrompts);
    setIsEditing(false);
  };

  const filteredPrompts = prompts.filter(p => {
    const modeMatch = filterMode === "All" || p.mode === filterMode;
    const typeMatch = filterType === "All" || p.type === filterType;
    return modeMatch && typeMatch;
  });

  return (
    <main className="flex min-h-screen flex-col items-center py-20 px-8 bg-background">
      <div className="max-w-5xl w-full">
        <header className="mb-12 flex justify-between items-end">
          <div>
            <Link href="/" className="inline-block mb-8 text-sm font-medium text-brand-secondary hover:text-brand-primary transition-colors">
              ← Back Home
            </Link>
            <h1 className="text-4xl font-light text-brand-primary tracking-tight mb-2">
              Admin Panel
            </h1>
            <p className="text-brand-secondary">Manage reflection prompts.</p>
          </div>
          
          <button 
            onClick={handleAddNew}
            className="flex items-center gap-2 bg-brand-primary text-white px-6 py-3 rounded-full hover:bg-brand-primary/90 transition-all text-sm font-medium"
          >
            <Plus className="w-4 h-4" /> Add Prompt
          </button>
        </header>

        {isEditing ? (
          <div className="bg-white p-8 rounded-3xl border border-brand-border mb-12 shadow-sm animate-fade-in-up">
            <h2 className="text-2xl font-medium mb-6 text-brand-primary">
              {prompts.some(p => p.id === currentPrompt.id) ? "Edit Prompt" : "New Prompt"}
            </h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-brand-secondary mb-2">Mode</label>
                <select 
                  className="w-full p-3 rounded-xl border border-brand-border bg-background focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                  value={currentPrompt.mode}
                  onChange={e => setCurrentPrompt({...currentPrompt, mode: e.target.value as PromptMode})}
                >
                  <option value="Presence">Presence</option>
                  <option value="Connection">Connection</option>
                  <option value="Direction">Direction</option>
                  <option value="Design">Design</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-brand-secondary mb-2">Type</label>
                <select 
                  className="w-full p-3 rounded-xl border border-brand-border bg-background focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                  value={currentPrompt.type}
                  onChange={e => setCurrentPrompt({...currentPrompt, type: e.target.value as PromptType})}
                >
                  <option value="Quick Check">Quick Check</option>
                  <option value="Deeper Conversation">Deeper Conversation</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-brand-secondary mb-2">Prompt Text</label>
                <textarea 
                  className="w-full p-4 rounded-xl border border-brand-border bg-background focus:outline-none focus:ring-2 focus:ring-brand-primary/20 min-h-[120px]"
                  value={currentPrompt.text || ""}
                  onChange={e => setCurrentPrompt({...currentPrompt, text: e.target.value})}
                  placeholder="Enter the reflection question here..."
                />
              </div>
              
              <div className="flex gap-4 pt-4">
                <button 
                  onClick={handleSavePrompt}
                  className="bg-brand-primary text-white px-8 py-3 rounded-full hover:bg-brand-primary/90 transition-all text-sm font-medium"
                >
                  Save Prompt
                </button>
                <button 
                  onClick={() => setIsEditing(false)}
                  className="bg-brand-accent text-brand-primary px-8 py-3 rounded-full hover:bg-brand-border transition-all text-sm font-medium"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="flex gap-4 mb-8">
              <select 
                className="p-3 rounded-xl border border-brand-border bg-white text-sm focus:outline-none"
                value={filterMode}
                onChange={e => setFilterMode(e.target.value)}
              >
                <option value="All">All Modes</option>
                <option value="Presence">Presence</option>
                <option value="Connection">Connection</option>
                <option value="Direction">Direction</option>
                <option value="Design">Design</option>
              </select>
              
              <select 
                className="p-3 rounded-xl border border-brand-border bg-white text-sm focus:outline-none"
                value={filterType}
                onChange={e => setFilterType(e.target.value)}
              >
                <option value="All">All Types</option>
                <option value="Quick Check">Quick Check</option>
                <option value="Deeper Conversation">Deeper Conversation</option>
              </select>
            </div>

            <div className="bg-white rounded-3xl border border-brand-border overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-brand-accent/50 border-b border-brand-border text-sm text-brand-secondary">
                  <tr>
                    <th className="p-4 font-medium">Mode</th>
                    <th className="p-4 font-medium">Type</th>
                    <th className="p-4 font-medium w-1/2">Prompt</th>
                    <th className="p-4 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {filteredPrompts.map(prompt => (
                    <tr key={prompt.id} className="hover:bg-brand-accent/20 transition-colors">
                      <td className="p-4 text-sm font-medium text-brand-primary">{prompt.mode}</td>
                      <td className="p-4 text-sm text-brand-secondary">{prompt.type}</td>
                      <td className="p-4 text-sm text-brand-primary">"{prompt.text}"</td>
                      <td className="p-4 flex justify-end gap-2">
                        <button 
                          onClick={() => handleEdit(prompt)}
                          className="p-2 text-brand-secondary hover:text-brand-primary transition-colors bg-white border border-brand-border rounded-lg"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDelete(prompt.id)}
                          className="p-2 text-brand-secondary hover:text-red-500 transition-colors bg-white border border-brand-border rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredPrompts.length === 0 && (
                <div className="p-8 text-center text-brand-secondary">
                  No prompts found matching the filters.
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
