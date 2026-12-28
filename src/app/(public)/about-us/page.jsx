
'use client';

import Link from 'next/link';
import {
  FiArrowRight,
  FiBookOpen,
  FiTarget,
  FiEye,
  FiUsers,
  FiAward,
  FiTrendingUp,
  FiHeart,
  FiCheckCircle,
  FiGlobe,
  FiShield,
  FiZap,
} from 'react-icons/fi';

const stats = [
  { value: '10K+', label: 'Active Students', icon: FiUsers },
  { value: '500+', label: 'Expert Teachers', icon: FiAward },
  { value: '200+', label: 'Online Courses', icon: FiBookOpen },
  { value: '50+', label: 'Learning Programs', icon: FiTrendingUp },
];

const values = [
  {
    icon: FiBookOpen,
    title: 'Quality Education',
    description:
      'We believe everyone deserves access to high-quality learning resources and educational opportunities.',
  },
  {
    icon: FiUsers,
    title: 'Student First',
    description:
      'Every decision we make focuses on creating a better and more supportive learning experience.',
  },
  {
    icon: FiZap,
    title: 'Innovation',
    description:
      'We use modern technology to make education smarter, simpler, and more accessible.',
  },
  {
    icon: FiShield,
    title: 'Trust & Security',
    description:
      'We build a safe and reliable learning environment for students, teachers, and parents.',
  },
];

export default function AboutUsPage() {
  return (
    <main className="overflow-hidden bg-[#F8FAFC] text-[#0F172A] dark:bg-[#0B1120] dark:text-[#F8FAFC]">

      {/* HERO SECTION */}
      <section className="relative px-5 py-24 sm:px-8 lg:py-32">
        <div className="absolute -left-32 top-10 h-80 w-80 animate-pulse rounded-full bg-indigo-400/15 blur-[100px]" />
        <div className="absolute -right-32 bottom-0 h-80 w-80 animate-pulse rounded-full bg-teal-400/15 blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

          <div className="animate-[fadeUp_0.8s_ease-out]">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700 dark:border-indigo-400/20 dark:bg-indigo-400/10 dark:text-indigo-300">
              <FiGlobe />
              About GateWayEdu
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Building a Better
              <span className="block bg-gradient-to-r from-[#4F46E5] to-[#0D9488] bg-clip-text text-transparent">
                Future Through
              </span>
              Education.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-[#64748B] dark:text-[#94A3B8] sm:text-lg">
              GateWayEdu is a modern educational platform designed to connect
              students, teachers, parents, and administrators in one smart
              learning environment. We make education more accessible,
              organized, and engaging for everyone.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/courses"
                className="group inline-flex items-center gap-2 rounded-xl bg-[#4F46E5] px-7 py-3.5 font-semibold text-white shadow-lg shadow-indigo-500/20 transition duration-300 hover:-translate-y-1 hover:bg-[#4338CA]"
              >
                Explore Courses
                <FiArrowRight className="transition group-hover:translate-x-1" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] px-7 py-3.5 font-semibold transition duration-300 hover:border-[#4F46E5] hover:text-[#4F46E5] dark:border-[#334155] dark:hover:text-indigo-300"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="relative mx-auto w-full max-w-lg animate-[fadeUp_1s_ease-out]">
            <div className="absolute inset-5 rounded-[40px] bg-gradient-to-br from-indigo-500/20 to-teal-500/20 blur-2xl" />

            <div className="relative rounded-[32px] border border-white/70 bg-white/80 p-6 shadow-2xl shadow-indigo-900/10 backdrop-blur-xl dark:border-white/10 dark:bg-[#111827]/90 sm:p-9">

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#64748B] dark:text-[#94A3B8]">
                    Learning Together
                  </p>
                  <h3 className="mt-1 text-xl font-bold">Our Community</h3>
                </div>
                <div className="rounded-2xl bg-indigo-100 p-3 text-2xl text-indigo-600 dark:bg-indigo-400/15 dark:text-indigo-300">
                  <FiBookOpen />
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  { icon: FiUsers, title: 'Students', number: '10K+' },
                  { icon: FiAward, title: 'Teachers', number: '500+' },
                  { icon: FiBookOpen, title: 'Courses', number: '200+' },
                  { icon: FiHeart, title: 'Satisfaction', number: '98%' },
                ].map((item, index) => (
                  <div
                    key={item.title}
                    style={{ animationDelay: `${index * 150}ms` }}
                    className="animate-[fadeUp_0.8s_ease-out_both] rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 transition duration-300 hover:-translate-y-2 hover:border-indigo-300 dark:border-[#334155] dark:bg-[#1E293B]"
                  >
                    <item.icon className="text-2xl text-[#4F46E5] dark:text-[#818CF8]" />
                    <h4 className="mt-4 text-2xl font-extrabold">{item.number}</h4>
                    <p className="mt-1 text-sm text-[#64748B] dark:text-[#94A3B8]">
                      {item.title}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-3 rounded-2xl bg-teal-50 p-4 dark:bg-teal-400/10">
                <div className="rounded-full bg-teal-100 p-2 text-teal-700 dark:bg-teal-400/20 dark:text-teal-300">
                  <FiCheckCircle />
                </div>
                <div>
                  <p className="font-semibold text-teal-800 dark:text-teal-300">
                    Learn Without Limits
                  </p>
                  <p className="text-xs text-teal-700/70 dark:text-teal-200/60">
                    Your journey, your future.
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -right-5 top-16 hidden animate-bounce rounded-2xl bg-[#0D9488] p-4 text-2xl text-white shadow-xl sm:block">
              <FiAward />
            </div>

            <div className="absolute -bottom-5 -left-5 hidden animate-pulse rounded-2xl bg-[#4F46E5] p-4 text-2xl text-white shadow-xl sm:block">
              <FiTarget />
            </div>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="border-y border-[#E2E8F0] bg-white px-5 py-12 dark:border-[#334155] dark:bg-[#111827]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center transition duration-300 hover:-translate-y-1">
              <stat.icon className="mx-auto mb-3 text-3xl text-[#4F46E5] dark:text-[#818CF8]" />
              <h3 className="text-3xl font-extrabold">{stat.value}</h3>
              <p className="mt-2 text-sm text-[#64748B] dark:text-[#94A3B8]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* STORY SECTION */}
      <section className="px-5 py-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          <div className="relative">
            <div className="absolute -left-5 -top-5 h-full w-full rounded-[30px] border-2 border-dashed border-indigo-300 dark:border-indigo-400/30" />
            <div className="relative flex min-h-[350px] flex-col justify-center overflow-hidden rounded-[30px] bg-gradient-to-br from-[#4F46E5] to-[#0D9488] p-9 text-white sm:p-14">
              <FiBookOpen className="mb-8 text-6xl opacity-90" />
              <h3 className="text-3xl font-extrabold leading-tight sm:text-4xl">
                Education is the foundation of a brighter tomorrow.
              </h3>
              <p className="mt-5 leading-7 text-white/80">
                Empowering people with knowledge, skills, and opportunities.
              </p>
              <div className="absolute -bottom-20 -right-10 h-64 w-64 rounded-full border-[35px] border-white/10" />
              <div className="absolute -right-8 -top-16 h-48 w-48 rounded-full border-[25px] border-white/10" />
            </div>
          </div>

          <div>
            <span className="font-bold uppercase tracking-widest text-[#0D9488]">
              Our Story
            </span>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Making Education
              <span className="text-[#4F46E5] dark:text-[#818CF8]"> Accessible to All</span>
            </h2>
            <p className="mt-6 leading-8 text-[#64748B] dark:text-[#94A3B8]">
              We created GateWayEdu with a simple idea: education should be
              connected, accessible, and easy to manage. Students need a better
              way to learn, teachers need effective tools to teach, and parents
              need a clear view of their children's progress.
            </p>
            <p className="mt-4 leading-8 text-[#64748B] dark:text-[#94A3B8]">
              GateWayEdu brings these experiences together through a unified
              platform where every user gets the tools and information they
              need.
            </p>

            <div className="mt-8 space-y-4">
              {[
                'A connected learning environment',
                'Better communication between everyone',
                'Smart tools for modern education',
              ].map((text) => (
                <div key={text} className="flex items-center gap-3">
                  <FiCheckCircle className="shrink-0 text-xl text-[#0D9488]" />
                  <span className="font-medium">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="bg-[#F1F5F9] px-5 py-24 dark:bg-[#111827] sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="font-bold uppercase tracking-widest text-[#0D9488]">
              Our Purpose
            </span>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Mission & Vision
            </h2>
            <p className="mt-4 leading-7 text-[#64748B] dark:text-[#94A3B8]">
              Everything we do is driven by our commitment to improving
              education through technology.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            <div className="group rounded-3xl border border-[#E2E8F0] bg-white p-8 shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-xl dark:border-[#334155] dark:bg-[#0B1120] sm:p-10">
              <div className="mb-6 inline-flex rounded-2xl bg-indigo-100 p-4 text-3xl text-indigo-600 transition group-hover:rotate-6 dark:bg-indigo-400/15 dark:text-indigo-300">
                <FiTarget />
              </div>
              <h3 className="text-2xl font-bold">Our Mission</h3>
              <p className="mt-4 leading-8 text-[#64748B] dark:text-[#94A3B8]">
                To provide an inclusive and technology-driven educational
                platform that empowers students, supports teachers, and keeps
                parents connected with the learning journey.
              </p>
            </div>

            <div className="group rounded-3xl border border-[#E2E8F0] bg-white p-8 shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-xl dark:border-[#334155] dark:bg-[#0B1120] sm:p-10">
              <div className="mb-6 inline-flex rounded-2xl bg-teal-100 p-4 text-3xl text-teal-700 transition group-hover:rotate-6 dark:bg-teal-400/15 dark:text-teal-300">
                <FiEye />
              </div>
              <h3 className="text-2xl font-bold">Our Vision</h3>
              <p className="mt-4 leading-8 text-[#64748B] dark:text-[#94A3B8]">
                To become a trusted digital gateway for education where
                technology removes barriers and creates opportunities for
                lifelong learning.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES SECTION */}
      <section className="px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="font-bold uppercase tracking-widest text-[#0D9488]">
              What Drives Us
            </span>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Our Core Values
            </h2>
            <p className="mt-4 leading-7 text-[#64748B] dark:text-[#94A3B8]">
              The principles that shape our platform and guide everything we do.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <div
                key={value.title}
                style={{ animationDelay: `${index * 120}ms` }}
                className="group animate-[fadeUp_0.8s_ease-out_both] rounded-3xl border border-[#E2E8F0] bg-white p-7 transition duration-500 hover:-translate-y-2 hover:border-indigo-300 hover:shadow-xl dark:border-[#334155] dark:bg-[#111827]"
              >
                <div className="inline-flex rounded-2xl bg-indigo-50 p-4 text-2xl text-[#4F46E5] transition duration-300 group-hover:rotate-6 group-hover:bg-[#4F46E5] group-hover:text-white dark:bg-indigo-400/10 dark:text-[#818CF8]">
                  <value.icon />
                </div>
                <h3 className="mt-6 text-xl font-bold">{value.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#64748B] dark:text-[#94A3B8]">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="px-5 pb-24 sm:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-gradient-to-r from-[#4338CA] via-[#4F46E5] to-[#0D9488] px-7 py-16 text-center text-white sm:px-14 sm:py-20">
          <div className="absolute -right-20 -top-28 h-72 w-72 rounded-full border-[35px] border-white/10" />
          <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full border-[35px] border-white/10" />

          <div className="relative">
            <span className="text-sm font-bold uppercase tracking-widest text-white/70">
              Start Your Journey
            </span>
            <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-extrabold sm:text-5xl">
              Your Gateway to Smarter Learning Starts Here.
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-7 text-white/80">
              Join a growing learning community and take the next step toward
              your educational goals.
            </p>

            <Link
              href="/register"
              className="group mt-9 inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 font-bold text-[#4338CA] shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-indigo-50"
            >
              Join GateWayEdu
              <FiArrowRight className="transition group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      <style jsx global>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </main>
  );
}
