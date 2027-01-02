'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { JetBrains_Mono } from 'next/font/google';

// Load JetBrains Mono: crisp, techy, and highly readable next to Press Start 2P
const bodyFont = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'] });

// Shared pill input styles
const inputWrap = 'flex h-12 items-center rounded-full border border-[#2f333d] bg-[#161922] transition focus-within:border-[#4285F4] focus-within:ring-1 focus-within:ring-[#4285F4]/60';
const inputCls = 'h-full min-w-0 flex-1 bg-transparent text-[1.02rem] text-white placeholder-[#8b92a3] outline-none';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);

  // Frontend-only submit: navigate directly to home
  const onSubmit = (e: FormEvent) => { e.preventDefault(); router.push('/'); };

  return (
    // Uniform solid pitch-black viewport (no navbar, grids, glows, or gradients)
    <main className={`${bodyFont.className} relative flex min-h-dvh flex-col overflow-hidden bg-black font-medium text-white lg:items-center lg:justify-center lg:px-12 lg:py-8`}>
      {/* Shared SVG grain filter for flat matte texture */}
      <svg aria-hidden className="pointer-events-none absolute h-0 w-0">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </svg>

      {/* Left-side organic grainy Google-colored shapes bleeding from corners (desktop only) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block">
        <svg className="h-full w-full" viewBox="0 0 1440 810" preserveAspectRatio="xMinYMid slice">
          {/* Top-left overlapping cluster */}
          <circle cx="20" cy="40" r="190" fill="#4285F4" />
          <circle cx="-10" cy="215" r="145" fill="#FBBC05" />
          <circle cx="-25" cy="145" r="78" fill="#34A853" />
          <circle cx="330" cy="-35" r="115" fill="#EA4335" />
          {/* Bottom-left overlapping cluster */}
          <path d="M-40 420 L315 840 L45 840 L-60 560 Z" fill="#EA4335" />
          <circle cx="5" cy="790" r="205" fill="#4285F4" />
          <circle cx="275" cy="835" r="125" fill="#FBBC05" />
          <circle cx="435" cy="840" r="205" fill="#34A853" />
          <circle cx="215" cy="610" r="32" fill="#4285F4" />
        </svg>
        {/* Subtle right-side corner accents (pinned to right edges, lighter than left) */}
        <svg className="absolute right-0 top-0 h-44 w-44" viewBox="0 0 180 180">
          <circle cx="170" cy="10" r="78" fill="#4285F4" />
          <circle cx="110" cy="58" r="24" fill="#FBBC05" />
        </svg>
        <svg className="absolute bottom-0 right-0 h-48 w-48" viewBox="0 0 190 190">
          <circle cx="185" cy="180" r="90" fill="#34A853" />
          <circle cx="105" cy="112" r="16" fill="#EA4335" />
        </svg>
        <div className="absolute inset-0 opacity-[0.18] mix-blend-overlay" style={{ filter: 'url(#grain)' }} />
      </div>

      {/* Responsive two-column split (16:9 desktop, centered single card on mobile) */}
      <div className="relative z-10 flex w-full max-w-[1280px] flex-1 flex-col items-center justify-center lg:flex-none lg:flex-row lg:justify-between lg:gap-16">
        {/* Left column: DEVOLUTION branding (desktop only) */}
        <section className="hidden max-w-lg lg:block lg:pl-14">
          <h1 className="font-devolution text-[2.6rem] font-normal leading-tight tracking-[-0.02em] text-white xl:text-[3.2rem]">DEVOLUTION</h1>
          <p className="mt-4 max-w-[440px] text-[1.22rem] leading-relaxed text-[#b4b9c5]">
            Two days of real engineering, live code, and builders sharing what actually works.
          </p>
        </section>

        {/* Right column: Login card */}
        <section className="flex w-full flex-1 flex-col overflow-hidden bg-[#111318] lg:max-w-[580px] lg:flex-none lg:translate-x-6 lg:rounded-[36px] lg:border lg:border-[#1E2230]">
          {/* Grainy GDG geometric card header banner */}
          <div className="relative isolate flex h-[196px] shrink-0 flex-col items-center justify-center overflow-hidden bg-[#1f4aa8] pb-8 text-center lg:h-[228px]">
            <div aria-hidden className="absolute -bottom-14 -left-14 h-36 w-32 rounded-full bg-[#FBBC05] sm:-bottom-16 sm:-left-16 sm:h-48 sm:w-44" />
            <div aria-hidden className="absolute -right-14 -top-12 h-48 w-48 rounded-full bg-[#EA4335]" />
            <div aria-hidden className="absolute -bottom-16 -right-10 h-36 w-48 -rotate-[14deg] rounded-full bg-[#34A853]" />
            <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.22] mix-blend-overlay" style={{ filter: 'url(#grain)' }} />
            <h2 className="font-devolution relative z-10 text-[1.45rem] font-normal tracking-[0.02em] lg:text-[1.7rem]">Log in</h2>
            <p className="font-devolution relative z-10 mt-2 whitespace-nowrap text-[0.52rem] font-normal tracking-[0.04em] text-white/85 sm:text-[0.58rem] lg:text-[0.62rem]">GDG-MITWPU • DEVOLUTION</p>
          </div>

          {/* Overlapping form sheet */}
          <div className="relative z-20 -mt-8 flex-1 rounded-t-[28px] bg-[#111318] px-6 pb-9 pt-8 sm:px-8 lg:px-10 lg:pb-11 lg:pt-9">
            {/* Google sign-in button (visual stub) */}
            <button type="button" className="flex h-[52px] w-full cursor-pointer items-center justify-center gap-3 rounded-full border border-[#2f333d] text-[1.02rem] font-medium transition hover:border-white/25 hover:bg-white/[0.04]">
              <svg aria-hidden className="h-[19px] w-[19px]" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
                <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
              </svg>
              Sign in with Google
            </button>

            <div className="my-5 flex items-center gap-4 text-[0.84rem] text-[#8b92a3]">
              <span className="h-px flex-1 bg-white/10" />or<span className="h-px flex-1 bg-white/10" />
            </div>

            {/* Email & password form (accepts any input) */}
            <form onSubmit={onSubmit} noValidate className="space-y-4">
              <div>
                <label htmlFor="email" className="mb-1.5 block text-[0.84rem] font-medium text-[#d4d7de]">Email</label>
                <div className={`${inputWrap} px-4`}>
                  <svg aria-hidden className="mr-3 h-4 w-4 shrink-0 text-[#8b92a3]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a2 2 0 0 1-2.06 0L2 7" /></svg>
                  <input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" className={inputCls} />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="mb-1.5 block text-[0.84rem] font-medium text-[#d4d7de]">Password</label>
                <div className={`${inputWrap} overflow-hidden`}>
                  <svg aria-hidden className="ml-4 mr-3 h-4 w-4 shrink-0 text-[#8b92a3]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                  <input id="password" type={show ? 'text' : 'password'} autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••••••" className={`${inputCls} pr-3`} />
                  {/* Password visibility toggle */}
                  <button type="button" onClick={() => setShow((v) => !v)} aria-label={show ? 'Hide password' : 'Show password'} aria-pressed={show} className="flex h-full w-12 shrink-0 cursor-pointer items-center justify-center border-l border-[#2f333d] text-[#c3c7d1] hover:bg-white/[0.04] hover:text-white">
                    <svg aria-hidden className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      {show ? <><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19M14.12 14.12a3 3 0 1 1-4.24-4.24" /><path d="M1 1l22 22" /></> : <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></>}
                    </svg>
                  </button>
                </div>
                <div className="mt-2 text-right">
                  <button type="button" className="cursor-pointer text-[0.82rem] text-[#9aa0ae] underline underline-offset-2 hover:text-white">Forgot password?</button>
                </div>
              </div>

              {/* Primary submit button */}
              <button type="submit" className="!mt-4 h-[52px] w-full cursor-pointer rounded-full bg-[#4285F4] text-[1.08rem] font-extrabold tracking-[0.04em] transition hover:bg-[#3376e6] active:bg-[#2b68d1]">
                Log in
              </button>
            </form>

            {/* Footer register link */}
            <p className="mt-6 text-center text-[0.95rem] leading-relaxed text-[#d4d7de]">
              Don&apos;t have an account?<br />
              <Link href="/register" className="font-medium text-white underline underline-offset-4 hover:text-[#7cacf8]">Register for DEVOLUTION</Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
