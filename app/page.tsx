
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import ReactMarkdown from 'react-markdown';
import { Calendar, MapPin, Briefcase, GraduationCap, HelpCircle, ArrowDown } from 'lucide-react';
import { MotionSection } from '@/app/_components/MotionSection';
import { RegisterForm } from '@/app/_components/RegisterForm';

// Force static build-time generation
export const dynamic = 'force-static';

export default function EventSinglePage() {
  const filePath = path.join(process.cwd(), 'content', 'page.md');
  const rawFile = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(rawFile);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-indigo-500/30">
      {/* Sticky Minimal Navbar */}
      <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md">
        <nav className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4 text-sm">
          <a href="#home" className="font-bold tracking-tight text-white">
            {data.eventTitle}
          </a>
          <div className="flex items-center gap-5 text-zinc-400">
            <a href="#about" className="hover:text-white">About</a>
            <a href="#schedule" className="hover:text-white">Schedule</a>
            <a href="#faq" className="hover:text-white">FAQ</a>
            <a
              href="#register"
              className="rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
            >
              Register
            </a>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-4xl px-6">
        {/* #HOME */}
        <MotionSection id="home" className="pt-24 pb-20 text-center sm:text-left">
          <div className="mb-4 inline-flex flex-wrap items-center gap-4 text-xs font-medium text-indigo-400">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" /> {data.eventDates}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" /> {data.location}
            </span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            {data.eventTitle}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400">
            {data.heroSubtitle}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4 sm:justify-start">
            <a
              href="#register"
              className="rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
            >
              Claim Your Spot
            </a>
            <a
              href="#about"
              className="flex items-center gap-2 rounded-lg border border-zinc-800 px-6 py-3 text-sm font-semibold text-zinc-300 transition hover:bg-zinc-900"
            >
              About the event <ArrowDown className="h-4 w-4" />
            </a>
          </div>
        </MotionSection>

        <hr className="border-zinc-800/80" />

        {/* #ABOUT (Rendered directly from Markdown body) */}
        <MotionSection id="about">
          <article className="prose prose-invert max-w-none prose-headings:font-bold prose-h2:text-2xl prose-p:text-zinc-400 prose-li:text-zinc-300">
            <ReactMarkdown>{content}</ReactMarkdown>
          </article>
        </MotionSection>

        <hr className="border-zinc-800/80" />

        {/* #SCHEDULE (2-Day Split) */}
        <MotionSection id="schedule">
          <h2 className="mb-8 text-2xl font-bold text-white">Event Schedule</h2>
          <div className="grid gap-8 md:grid-cols-2">
            {data.tracks.map((track: any, idx: number) => (
              <div
                key={track.day}
                className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                    {track.day}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-800 px-3 py-1 text-xs font-medium text-zinc-200">
                    {idx === 0 ? (
                      <Briefcase className="h-3.5 w-3.5 text-amber-400" />
                    ) : (
                      <GraduationCap className="h-3.5 w-3.5 text-emerald-400" />
                    )}
                    {track.badge}
                  </span>
                </div>
                <h3 className="mb-6 text-lg font-bold text-white">{track.audience}</h3>

                <div className="space-y-5">
                  {track.sessions.map((session: any) => (
                    <div key={session.time} className="border-l-2 border-zinc-700 pl-4">
                      <p className="text-xs font-mono text-zinc-400">{session.time}</p>
                      <p className="mt-0.5 font-medium text-zinc-100">{session.title}</p>
                      <p className="text-xs text-zinc-500">{session.speaker}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </MotionSection>

        <hr className="border-zinc-800/80" />

        {/* #FAQ */}
        <MotionSection id="faq">
          <h2 className="mb-8 flex items-center gap-2 text-2xl font-bold text-white">
            <HelpCircle className="h-6 w-6 text-indigo-400" /> Frequently Asked Questions
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {data.faqs.map((item: any) => (
              <div
                key={item.q}
                className="rounded-xl border border-zinc-800/80 bg-zinc-900/30 p-5"
              >
                <h3 className="font-semibold text-zinc-100">{item.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.a}</p>
              </div>
            ))}
          </div>
        </MotionSection>

        <hr className="border-zinc-800/80" />

        {/* #REGISTER */}
        <MotionSection id="register" className="pb-32">
          <div className="mx-auto max-w-md">
            <h2 className="mb-2 text-center text-2xl font-bold text-white">Register Now</h2>
            <p className="mb-8 text-center text-sm text-zinc-400">
              Select your track below. Submissions log a minimal JSON object to the console.
            </p>
            <RegisterForm />
          </div>
        </MotionSection>
      </main>
    </div>
  );
}

