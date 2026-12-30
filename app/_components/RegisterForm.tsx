
'use client';

import { useState, FormEvent } from 'react';
import { CheckCircle2, Send } from 'lucide-react';

export function RegisterForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    // Minimal JSON payload
    const payload = {
      name: formData.get('name'),
      email: formData.get('email'),
      track: formData.get('track'), // 'pro-day-1' | 'student-day-2'
      timestamp: new Date().toISOString(),
    };

    console.log('Registration Payload:', JSON.stringify(payload, null, 2));
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-8 text-center">
        <CheckCircle2 className="mx-auto mb-3 h-10 w-10 text-emerald-400" />
        <h3 className="text-xl font-semibold text-white">You&apos;re on the list!</h3>
        <p className="mt-2 text-sm text-zinc-400">
          Open your browser console to inspect the minimal JSON payload.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-6 text-xs text-emerald-400 underline hover:text-emerald-300"
        >
          Register another attendee
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 sm:p-8"
    >
      <div>
        <label className="mb-1.5 block text-sm font-medium text-zinc-300">Full Name</label>
        <input
          name="name"
          type="text"
          required
          placeholder="Ada Lovelace"
          className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm text-white focus:border-indigo-500 focus:outline-none"
        />
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-zinc-300">Email Address</label>
        <input
          name="email"
          type="email"
          required
          placeholder="ada@example.com"
          className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm text-white focus:border-indigo-500 focus:outline-none"
        />
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-zinc-300">Select Day / Track</label>
        <select
          name="track"
          required
          className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm text-white focus:border-indigo-500 focus:outline-none"
        >
          <option value="pro-day-1">Day 1 — Working Professionals (Oct 24)</option>
          <option value="student-day-2">Day 2 — Students & Early Career (Oct 25)</option>
        </select>
      </div>

      <button
        type="submit"
        className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
      >
        <Send className="h-4 w-4" />
        Complete Registration
      </button>
    </form>
  );
}
