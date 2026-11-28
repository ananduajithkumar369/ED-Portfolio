"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePortfolio } from "@/context/PortfolioContext";
import { Send, CheckCircle2, AlertCircle, ArrowUpRight } from "lucide-react";
import * as LucideIcons from "lucide-react";

export default function ContactPage() {
  const { addContactSubmission, contactChannels } = usePortfolio();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Video Editing",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      setError("Please fill in your name, email, and project details.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "1da7b78b-7bb8-4b31-8060-d267e1e9096c",
          name: formData.name,
          email: formData.email,
          subject: `Portfolio Inquiry: ${formData.subject}`,
          message: formData.message,
        }),
      });

      const result = await response.json();

      if (result.success) {
        addContactSubmission(formData);
        setIsSubmitting(false);
        setSuccess(true);

        setFormData({
          name: "",
          email: "",
          subject: "Video Editing",
          message: "",
        });

        setTimeout(() => setSuccess(false), 4000);
      } else {
        setIsSubmitting(false);
        setError(
          "Could not send your message. Please try again or reach out directly."
        );
      }
    } catch {
      setIsSubmitting(false);
      setError("Network error. Unable to reach the form service right now.");
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-5 md:px-8 flex flex-col gap-12 w-full pt-6">
      {/* Header */}
      <div className="text-left flex flex-col gap-2.5">
        <span className="font-mono text-xs font-medium text-blue-700">
          Contact
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-zinc-950">
          Start a{" "}
          <span className="text-blue-700">
            conversation
          </span>
        </h1>
        <p className="text-zinc-600 text-sm md:text-base max-w-xl leading-relaxed">
          Share a brief for reel editing, social media management, or custom
          Django and React development.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
        {/* Left Column: Direct Channels */}
        <div className="lg:col-span-5 flex flex-col gap-3.5">
          <span className="font-mono text-xs font-medium text-zinc-500">
            Direct channels
          </span>

          {(contactChannels && contactChannels.length > 0
            ? contactChannels
            : []
          ).map((ch, idx) => {
            const Icon = LucideIcons[ch.icon_name] || LucideIcons.Mail;
            return (
              <a
                key={ch.id || idx}
                href={ch.link}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-card p-5 rounded-xl flex items-start justify-between gap-4 transition-all duration-200 group"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-zinc-100 border border-zinc-200 flex items-center justify-center text-zinc-800 group-hover:bg-zinc-950 group-hover:text-white group-hover:border-zinc-950 transition-colors flex-shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="font-display text-zinc-950 text-sm font-semibold">
                      {ch.name}
                    </span>
                    <span className="text-zinc-800 font-mono text-xs truncate">
                      {ch.value}
                    </span>
                    <p className="text-zinc-500 text-xs leading-relaxed mt-1">
                      {ch.desc}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-900 flex-shrink-0 mt-0.5 transition-colors" />
              </a>
            );
          })}
        </div>

        {/* Right Column: Contact Form */}
        <div className="lg:col-span-7 flex flex-col gap-3.5">
          <span className="font-mono text-xs font-medium text-zinc-500">
            Send a message
          </span>

          <div className="bg-white border border-zinc-200 rounded-2xl p-6 md:p-8 shadow-[0_1px_3px_rgba(9,9,11,0.04)]">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {error && (
                <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <AnimatePresence>
                {success && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <span>
                      Message sent successfully. I&apos;ll get back to you
                      shortly.
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-zinc-700">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-zinc-300 text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-950 focus:ring-2 focus:ring-zinc-950/10 transition-all"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-zinc-700">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-zinc-300 text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-950 focus:ring-2 focus:ring-zinc-950/10 transition-all"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-zinc-700">
                  Inquiry type
                </label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-zinc-300 text-sm text-zinc-950 focus:outline-none focus:border-zinc-950 focus:ring-2 focus:ring-zinc-950/10 transition-all"
                >
                  <option value="Video Editing">
                    Vertical Reel &amp; Commercial Editing
                  </option>
                  <option value="SMM Management">
                    Digital Marketing, Meta Ads &amp; SMM
                  </option>
                  <option value="Full-Stack Dev">
                    Django + React Web Development
                  </option>
                  <option value="Creative Design">
                    Brand Identity &amp; Poster Design
                  </option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-zinc-700">
                  Project details
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Tell me about your timeline, scope, or creative goals..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-zinc-300 text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-950 focus:ring-2 focus:ring-zinc-950/10 transition-all resize-none leading-relaxed"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-lg bg-zinc-950 hover:bg-zinc-800 text-white font-medium text-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Sending message...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
