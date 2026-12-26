
'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const roles = [
  {
    id: 'student',
    label: 'Student',
    emoji: '🎓',
    title: 'Unlock Your Potential Through Learning.',
    description:
      'Explore courses, complete assignments, track your progress, and build the skills you need to achieve your dreams.',
    stat1: '85%',
    stat1Label: 'Learning Progress',
    stat2: '12',
    stat2Label: 'Completed Lessons',
    task: 'Continue Your Learning Journey',
    progress: 75,
  },
  {
    id: 'instructor',
    label: 'Instructor',
    emoji: '👨‍🏫',
    title: 'Inspire Learners. Shape The Future.',
    description:
      'Create engaging courses, manage classrooms, evaluate assignments, and empower the next generation.',
    stat1: '128',
    stat1Label: 'Total Students',
    stat2: '08',
    stat2Label: 'Active Courses',
    task: 'Review Student Assignments',
    progress: 60,
  },
  {
    id: 'parent',
    label: 'Parent',
    emoji: '👨‍👩‍👧',
    title: 'Be Part of Your Child’s Success.',
    description:
      'Stay connected with your child’s academic journey, attendance, achievements, and learning progress.',
    stat1: '96%',
    stat1Label: 'Attendance',
    stat2: 'A+',
    stat2Label: 'Latest Grade',
    task: 'View Monthly Progress',
    progress: 90,
  },
  {
    id: 'admin',
    label: 'Admin',
    emoji: '🛡️',
    title: 'One Platform. Complete Control.',
    description:
      'Manage users, oversee academic activities, monitor performance, and organize your entire education platform.',
    stat1: '1.2K',
    stat1Label: 'Total Users',
    stat2: '48',
    stat2Label: 'Active Courses',
    task: 'Review Pending Approvals',
    progress: 80,
  },
];

export default function Banner() {
  const [activeRole, setActiveRole] = useState('student');
  const [search, setSearch] = useState('');

  const currentRole = roles.find(
    (role) => role.id === activeRole
  );

  const handleSearch = (e) => {
    e.preventDefault();
    if (!search.trim()) return;

    window.location.href = `/courses?search=${encodeURIComponent(search.trim())}`;
  };

  return (
    <section className="gateway-banner relative isolate min-h-[720px] overflow-hidden">

      {/* Background Image */}
      <div className="absolute inset-0 -z-30">
        <Image
          src="/Images/high-school-banner.jpg.jpeg"
          alt="Students learning together in a classroom"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Image Overlay */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-r from-slate-950/95 via-indigo-950/90 to-slate-950/75" />

      {/* Animated Background */}
      <div className="banner-glow banner-glow-one" />
      <div className="banner-glow banner-glow-two" />

      <div className="banner-particles" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 py-20 sm:px-8 lg:min-h-[720px] lg:grid-cols-2 lg:py-24">

        {/* LEFT CONTENT */}
        <div className="banner-content relative z-10">

          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-md">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Welcome to GateWayEdu
          </div>

          <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Empowering Minds.
            <br />
            Building
            <span className="banner-gradient-text"> Futures.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-slate-200 sm:text-lg">
            A smarter way to learn, teach, and grow. Connect students,
            instructors, parents, and administrators through one
            powerful education platform.
          </p>

          {/* Role Switcher */}
          <div className="mt-9">
            <p className="mb-3 text-sm font-semibold text-white">
              Explore your experience
            </p>

            <div className="flex flex-wrap gap-2">
              {roles.map((role) => (
                <button
                  key={role.id}
                  onClick={() => setActiveRole(role.id)}
                  className={`rounded-full border px-4 py-2.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 ${
                    activeRole === role.id
                      ? 'border-indigo-400 bg-indigo-500 text-white shadow-lg shadow-indigo-500/30'
                      : 'border-white/20 bg-white/10 text-slate-200 backdrop-blur-md hover:border-white/50 hover:bg-white/20'
                  }`}
                >
                  {role.emoji} {role.label}
                </button>
              ))}
            </div>
          </div>

          {/* Dynamic Role Content */}
          <div key={activeRole} className="role-content mt-7">
            <h2 className="text-2xl font-bold leading-snug text-white sm:text-3xl">
              {currentRole.title}
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
              {currentRole.description}
            </p>
          </div>

          {/* CTA */}
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/courses"
              className="banner-button inline-flex items-center gap-3 rounded-xl bg-indigo-500 px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-indigo-500/30 transition-all duration-300 hover:-translate-y-1 hover:bg-indigo-600"
            >
              Explore Courses
              <span className="text-lg">→</span>
            </Link>

            <Link
              href="/demo"
              className="inline-flex items-center gap-3 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/20"
            >
              <span>▷</span>
              Take a Tour
            </Link>
          </div>

          {/* Search */}
          <form
            onSubmit={handleSearch}
            className="mt-9 flex max-w-lg items-center gap-2 rounded-2xl border border-white/20 bg-white/10 p-2 backdrop-blur-xl"
          >
            <span className="pl-3 text-xl text-white">⌕</span>

            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search courses or subjects..."
              className="min-w-0 flex-1 bg-transparent px-2 py-3 text-sm text-white outline-none placeholder:text-slate-300"
            />

            <button
              type="submit"
              className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-indigo-700 transition hover:bg-indigo-100"
            >
              Search
            </button>
          </form>
        </div>

        {/* RIGHT DASHBOARD */}
        <div className="banner-dashboard relative mx-auto w-full max-w-lg">

          {/* Main Card */}
          <div className="relative rounded-3xl border border-white/20 bg-slate-950/70 p-5 shadow-2xl shadow-black/30 backdrop-blur-2xl sm:p-7">

            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div>
                <p className="text-xs tracking-widest text-slate-400">
                  GATEWAYEDU / DASHBOARD
                </p>
                <h3 className="mt-2 text-xl font-bold text-white">
                  Welcome Back!
                </h3>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/20 text-2xl">
                {currentRole.emoji}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400">
                  Your workspace
                </p>
                <h4 className="mt-1 text-lg font-bold text-white">
                  {currentRole.label} Overview
                </h4>
              </div>

              <span className="rounded-full bg-emerald-400/10 px-3 py-1.5 text-xs font-bold text-emerald-400">
                ● Active
              </span>
            </div>

            {/* Stats */}
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-indigo-400/20 bg-indigo-500/15 p-5">
                <p className="text-xs text-slate-300">
                  {currentRole.stat1Label}
                </p>
                <h3 className="mt-3 text-3xl font-extrabold text-indigo-300">
                  {currentRole.stat1}
                </h3>
              </div>

              <div className="rounded-2xl border border-teal-400/20 bg-teal-500/15 p-5">
                <p className="text-xs text-slate-300">
                  {currentRole.stat2Label}
                </p>
                <h3 className="mt-3 text-3xl font-extrabold text-teal-300">
                  {currentRole.stat2}
                </h3>
              </div>
            </div>

            {/* Progress */}
            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs text-slate-400">
                    Recommended activity
                  </p>
                  <h4 className="mt-2 text-sm font-bold text-white">
                    {currentRole.task}
                  </h4>
                </div>
                <span className="text-sm font-bold text-indigo-300">
                  {currentRole.progress}%
                </span>
              </div>

              <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  key={activeRole}
                  className="progress-fill h-full rounded-full bg-gradient-to-r from-indigo-500 to-teal-400"
                  style={{ '--progress': `${currentRole.progress}%` }}
                />
              </div>
            </div>

            {/* Bottom Items */}
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-white/5 p-4">
                <span className="text-xl">📚</span>
                <p className="mt-2 text-sm font-bold text-white">
                  Learning
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Keep improving
                </p>
              </div>

              <div className="rounded-xl bg-white/5 p-4">
                <span className="text-xl">🏆</span>
                <p className="mt-2 text-sm font-bold text-white">
                  Achievement
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Celebrate success
                </p>
              </div>
            </div>
          </div>

          {/* Floating Card 1 */}
          <div className="floating-card absolute -left-8 top-20 hidden items-center gap-3 rounded-2xl border border-white/20 bg-slate-900/90 p-4 shadow-xl backdrop-blur-xl sm:flex">
            <span className="text-2xl">⭐</span>
            <div>
              <p className="text-sm font-bold text-white">
                Keep Growing!
              </p>
              <p className="text-xs text-slate-400">
                Every step counts
              </p>
            </div>
          </div>

          {/* Floating Card 2 */}
          <div className="floating-card-two absolute -right-7 bottom-20 hidden items-center gap-3 rounded-2xl border border-white/20 bg-slate-900/90 p-4 shadow-xl backdrop-blur-xl sm:flex">
            <span className="text-2xl">🚀</span>
            <div>
              <p className="text-sm font-bold text-white">
                Learn & Succeed
              </p>
              <p className="text-xs text-slate-400">
                Your future awaits
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Wave */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-8 w-full bg-[var(--bg-canvas)] [clip-path:polygon(0_70%,100%_0,100%_100%,0_100%)]" />

      <style jsx>{`
        .banner-content {
          animation: slideUp 0.9s ease both;
        }

        .banner-dashboard {
          animation: dashboardEnter 1s ease 0.2s both;
        }

        .banner-gradient-text {
          background: linear-gradient(90deg, #818cf8, #2dd4bf, #a5b4fc);
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: gradientMove 4s linear infinite;
        }

        .role-content {
          animation: roleEnter 0.45s ease both;
        }

        .floating-card {
          animation: float 4s ease-in-out infinite;
        }

        .floating-card-two {
          animation: float 5s ease-in-out 0.5s infinite;
        }

        .banner-glow {
          position: absolute;
          z-index: -10;
          width: 300px;
          height: 300px;
          border-radius: 50%;
          filter: blur(90px);
          opacity: 0.3;
          pointer-events: none;
        }

        .banner-glow-one {
          top: 10%;
          left: 20%;
          background: #6366f1;
          animation: glowMove 9s ease-in-out infinite alternate;
        }

        .banner-glow-two {
          right: 10%;
          bottom: 5%;
          background: #0d9488;
          animation: glowMove 11s ease-in-out infinite alternate-reverse;
        }

        .banner-particles {
          position: absolute;
          inset: 0;
          z-index: -10;
          pointer-events: none;
          opacity: 0.25;
          background-image: radial-gradient(#ffffff 1px, transparent 1px);
          background-size: 42px 42px;
          animation: particlesMove 30s linear infinite;
        }

        .progress-fill {
          animation: progressEnter 1.2s ease both;
          width: var(--progress);
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(35px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes dashboardEnter {
          from {
            opacity: 0;
            transform: translateX(50px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }

        @keyframes roleEnter {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-14px);
          }
        }

        @keyframes glowMove {
          from {
            transform: translate(0, 0) scale(1);
          }
          to {
            transform: translate(50px, -35px) scale(1.3);
          }
        }

        @keyframes particlesMove {
          from {
            background-position: 0 0;
          }
          to {
            background-position: 84px 84px;
          }
        }

        @keyframes gradientMove {
          to {
            background-position: 200% center;
          }
        }

        @keyframes progressEnter {
          from {
            width: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .banner-content,
          .banner-dashboard,
          .role-content,
          .floating-card,
          .floating-card-two,
          .banner-gradient-text,
          .banner-glow,
          .banner-particles,
          .progress-fill {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}
