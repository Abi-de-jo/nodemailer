import React, { useState } from "react";

type FormData = {
  name: string;
  subject: string;
  message: string;
};

export default function ContactForm() {
  const [form, setForm] = useState<FormData>({
    name: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [serverMsg, setServerMsg] = useState("");

  const validate = () => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};

    if (!form.name || form.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    if (!form.subject || form.subject.trim().length < 3) {
      newErrors.subject = "Subject must be at least 3 characters";
    }

    if (!form.message || form.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerMsg("");

    if (!validate()) return;

    try {
      setStatus("loading");
      const res = await fetch("http://localhost:4000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data?.message || "Something went wrong");

      setStatus("success");
      setServerMsg("Thanks! Your message has been sent.");
     } catch (err: any) {
      setStatus("error");
      setServerMsg(err.message || "Failed to send message");
    } finally {
      setTimeout(() => setStatus("idle"), 1500);
    }
  };

  return (
    <section className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-black text-white">
      <div className="mx-auto max-w-3xl px-6 py-16">
        <div className="mb-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Contact Us</h1>
          <p className="mt-2 text-slate-300">Got feedback or questions? We’d love to hear from you!</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 rounded-2xl bg-white/5 p-6 backdrop-blur border border-white/10 shadow-xl">
          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-slate-200">Name</label>
            <input
              id="name"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your full name"
              className={`mt-2 w-full rounded-xl border bg-transparent px-4 py-3 outline-none transition
                ${errors.name ? "border-rose-500 focus:ring-rose-500" : "border-white/15 focus:ring-2 focus:ring-indigo-500"}
              `}
            />
            {errors.name && <p className="mt-2 text-sm text-rose-400">{errors.name}</p>}
          </div>

          {/* Subject */}
          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-slate-200">Subject</label>
            <input
              id="subject"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="What’s this about?"
              className={`mt-2 w-full rounded-xl border bg-transparent px-4 py-3 outline-none transition
                ${errors.subject ? "border-rose-500 focus:ring-rose-500" : "border-white/15 focus:ring-2 focus:ring-indigo-500"}
              `}
            />
            {errors.subject && <p className="mt-2 text-sm text-rose-400">{errors.subject}</p>}
          </div>

          {/* Message */}
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-slate-200">Message</label>
            <textarea
              id="message"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Type your message…"
              rows={6}
              className={`mt-2 w-full rounded-xl border bg-transparent px-4 py-3 outline-none transition resize-y
                ${errors.message ? "border-rose-500 focus:ring-rose-500" : "border-white/15 focus:ring-2 focus:ring-indigo-500"}
              `}
            />
            {errors.message && <p className="mt-2 text-sm text-rose-400">{errors.message}</p>}
          </div>

          {/* Status Message */}
          {serverMsg && (
            <div className={`rounded-xl px-4 py-3 text-sm ${status === "success" ? "bg-emerald-500/10 text-emerald-300 border border-emerald-500/30" : ""}`}>
              {serverMsg}
            </div>
          )}

          {/* Submit */}
          <button
            disabled={status === "loading"}
            type="submit"
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-500 disabled:opacity-60"
          >
            {status === "loading" ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/60 border-t-transparent" />
                Sending…
              </>
            ) : (
              <>
                Send
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M5 12h14" strokeWidth="2" strokeLinecap="round" />
                  <path d="m12 5 7 7-7 7" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </>
            )}
          </button>

          <p className="text-xs text-slate-400">We don’t store your data. All messages are securely sent to the admin.</p>
        </form>
      </div>
    </section>
  );
}
