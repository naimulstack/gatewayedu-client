
'use client';

import Link from 'next/link';
import {
  LuArrowRight,
  LuBookOpen,
  LuMonitor,
  LuCpu,
  LuActivity,
  LuWifi,
  LuShield,
  LuCoffee,
  LuBus,
  LuUsers,
  LuMicroscope,
  LuMusic,
  LuCircleCheck,
  LuStar,
  LuClock,
  LuAward,
  LuGlobe,
} from 'react-icons/lu';

const facilities = [
  {
    icon: LuBookOpen,
    title: 'Modern Library',
    category: 'LEARNING',
    description:
      'A peaceful reading environment with academic books, reference materials, digital resources, and dedicated study spaces.',
    features: ['Extensive Book Collection', 'Quiet Study Zone', 'Digital Resources'],
    number: '01',
    color: 'indigo',
  },
  {
    icon: LuMonitor,
    title: 'Smart Classrooms',
    category: 'EDUCATION',
    description:
      'Interactive classroom experiences supported by modern presentation technology and digital learning tools.',
    features: ['Digital Presentations', 'Interactive Lessons', 'Multimedia Learning'],
    number: '02',
    color: 'teal',
  },
  {
    icon: LuCpu,
    title: 'Computer Lab',
    category: 'TECHNOLOGY',
    description:
      'A technology-focused learning space where students can develop practical computer and digital skills.',
    features: ['Computer Workstations', 'Internet Access', 'Practical Training'],
    number: '03',
    color: 'blue',
  },
  {
    icon: LuMicroscope,
    title: 'Science Laboratory',
    category: 'RESEARCH',
    description:
      'Hands-on learning facilities that encourage scientific exploration, experiments, and practical understanding.',
    features: ['Practical Experiments', 'Lab Equipment', 'Guided Activities'],
    number: '04',
    color: 'purple',
  },
  {
    icon: LuActivity,
    title: 'Sports & Fitness',
    category: 'SPORTS',
    description:
      'Opportunities for students to stay active, build teamwork, and develop healthy habits through physical activities.',
    features: ['Outdoor Activities', 'Team Sports', 'Fitness Programs'],
    number: '05',
    color: 'orange',
  },
  {
    icon: LuShield,
    title: 'Safety & Security',
    category: 'SAFETY',
    description:
      'A supportive learning environment with organized safety procedures and student protection measures.',
    features: ['Campus Monitoring', 'Safety Guidelines', 'Student Support'],
    number: '06',
    color: 'green',
  },
  {
    icon: LuWifi,
    title: 'High-Speed Internet',
    category: 'CONNECTIVITY',
    description:
      'Reliable internet connectivity that supports digital learning, research, and educational collaboration.',
    features: ['Internet Connectivity', 'Online Research', 'Digital Learning'],
    number: '07',
    color: 'blue',
  },
  {
    icon: LuCoffee,
    title: 'Cafeteria',
    category: 'CAMPUS LIFE',
    description:
      'A comfortable space where students can relax, socialize, and enjoy refreshments during breaks.',
    features: ['Comfortable Seating', 'Refreshment Area', 'Social Space'],
    number: '08',
    color: 'orange',
  },
  {
    icon: LuBus,
    title: 'Transport Service',
    category: 'TRANSPORT',
    description:
      'Organized transportation facilities designed to support convenient student commuting.',
    features: ['Student Transportation', 'Organized Routes', 'Travel Support'],
    number: '09',
    color: 'teal',
  },
  {
    icon: LuMusic,
    title: 'Arts & Cultural Space',
    category: 'CREATIVITY',
    description:
      'A creative environment where students can explore music, arts, cultural activities, and personal talents.',
    features: ['Cultural Activities', 'Creative Learning', 'Student Performances'],
    number: '10',
    color: 'purple',
  },
];

const highlights = [
  {
    icon: LuBookOpen,
    title: 'Better Learning',
    description: 'Resources that make education more engaging.',
  },
  {
    icon: LuUsers,
    title: 'Student Community',
    description: 'Spaces that encourage collaboration and teamwork.',
  },
  {
    icon: LuAward,
    title: 'Personal Growth',
    description: 'Opportunities to discover skills and talents.',
  },
];

const colorStyles = {
  indigo: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-300',
  teal: 'bg-teal-50 text-teal-700 dark:bg-teal-400/10 dark:text-teal-300',
  blue: 'bg-blue-50 text-blue-600 dark:bg-blue-400/10 dark:text-blue-300',
  purple: 'bg-purple-50 text-purple-600 dark:bg-purple-400/10 dark:text-purple-300',
  orange: 'bg-orange-50 text-orange-600 dark:bg-orange-400/10 dark:text-orange-300',
  green: 'bg-green-50 text-green-600 dark:bg-green-400/10 dark:text-green-300',
};

export default function FacilitiesPage() {
  return (
    <main className="overflow-hidden bg-[#F8FAFC] text-[#0F172A] dark:bg-[#0B1120] dark:text-[#F8FAFC]">

      {/* HERO SECTION */}
      <section className="relative px-5 py-24 sm:px-8 lg:py-32">
        <div className="absolute -left-32 top-10 h-80 w-80 animate-pulse rounded-full bg-indigo-400/15 blur-[100px]" />
        <div className="absolute -right-32 bottom-0 h-80 w-80 animate-pulse rounded-full bg-teal-400/15 blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          <div className="animate-[fadeUp_0.8s_ease-out]">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700 dark:border-indigo-400/20 dark:bg-indigo-400/10 dark:text-indigo-300">
              <LuStar />
              Campus Facilities
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Everything You Need
              <span className="block bg-gradient-to-r from-[#4F46E5] to-[#0D9488] bg-clip-text text-transparent">
                To Learn & Grow.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-[#64748B] dark:text-[#94A3B8] sm:text-lg">
              Explore a supportive educational environment equipped with
              learning resources, modern technology, creative spaces, and
              opportunities for every student's growth.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#all-facilities"
                className="group inline-flex items-center gap-2 rounded-xl bg-[#4F46E5] px-7 py-3.5 font-semibold text-white shadow-lg shadow-indigo-500/20 transition duration-300 hover:-translate-y-1 hover:bg-[#4338CA]"
              >
                Explore Facilities
                <LuArrowRight className="transition group-hover:translate-x-1" />
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] px-7 py-3.5 font-semibold transition hover:border-[#4F46E5] hover:text-[#4F46E5] dark:border-[#334155] dark:hover:text-indigo-300"
              >
                Contact Us
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-[#64748B] dark:text-[#94A3B8]">
              <span className="flex items-center gap-2">
                <LuCircleCheck className="text-[#0D9488]" />
                Student Focused
              </span>
              <span className="flex items-center gap-2">
                <LuCircleCheck className="text-[#0D9488]" />
                Modern Environment
              </span>
            </div>
          </div>

          {/* HERO DASHBOARD */}
          <div className="relative mx-auto w-full max-w-lg animate-[fadeUp_1s_ease-out]">
            <div className="absolute inset-5 rounded-[40px] bg-gradient-to-br from-indigo-500/20 to-teal-500/20 blur-2xl" />

            <div className="relative rounded-[32px] border border-white/70 bg-white/85 p-6 shadow-2xl shadow-indigo-900/10 backdrop-blur-xl dark:border-white/10 dark:bg-[#111827]/90 sm:p-8">

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#64748B] dark:text-[#94A3B8]">
                    Learning Environment
                  </p>
                  <h3 className="mt-1 text-xl font-bold">Explore Your Campus</h3>
                </div>

                <div className="rounded-2xl bg-indigo-100 p-3 text-2xl text-indigo-600 dark:bg-indigo-400/15 dark:text-indigo-300">
                  <LuBookOpen />
                </div>
              </div>

              <div className="mt-7 space-y-4">
                {[
                  { icon: LuBookOpen, title: 'Library', subtitle: 'Knowledge & Research', color: 'indigo' },
                  { icon: LuMonitor, title: 'Smart Classroom', subtitle: 'Interactive Learning', color: 'teal' },
                  { icon: LuCpu, title: 'Computer Lab', subtitle: 'Technology & Innovation', color: 'blue' },
                  { icon: LuActivity, title: 'Sports Center', subtitle: 'Health & Fitness', color: 'purple' },
                ].map((item, index) => (
                  <div
                    key={item.title}
                    style={{ animationDelay: `${index * 150}ms` }}
                    className="flex animate-[fadeUp_0.8s_ease-out_both] items-center gap-4 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition duration-300 hover:-translate-x-1 hover:border-indigo-300 dark:border-[#334155] dark:bg-[#1E293B]"
                  >
                    <div className={`rounded-xl p-3 text-xl ${colorStyles[item.color]}`}>
                      <item.icon />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h4 className="font-bold">{item.title}</h4>
                      <p className="mt-1 text-xs text-[#64748B] dark:text-[#94A3B8]">
                        {item.subtitle}
                      </p>
                    </div>

                    <LuCircleCheck className="shrink-0 text-lg text-[#0D9488]" />
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl bg-gradient-to-r from-indigo-50 to-teal-50 p-4 dark:from-indigo-400/10 dark:to-teal-400/10">
                <p className="font-semibold text-indigo-700 dark:text-indigo-300">
                  A Place to Learn, Explore & Achieve
                </p>
                <p className="mt-1 text-xs text-[#64748B] dark:text-[#94A3B8]">
                  Creating opportunities beyond the classroom.
                </p>
              </div>
            </div>

            <div className="absolute -right-5 top-16 hidden animate-bounce rounded-2xl bg-[#0D9488] p-4 text-2xl text-white shadow-xl sm:block">
              <LuAward />
            </div>

            <div className="absolute -bottom-5 -left-5 hidden animate-pulse rounded-2xl bg-[#4F46E5] p-4 text-2xl text-white shadow-xl sm:block">
              <LuStar />
            </div>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="border-y border-[#E2E8F0] bg-white px-5 py-14 dark:border-[#334155] dark:bg-[#111827] sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-9 md:grid-cols-3">
          {highlights.map((item, index) => (
            <div
              key={item.title}
              className="flex items-start gap-4 transition duration-300 hover:-translate-y-1"
            >
              <div className={`rounded-2xl p-4 text-2xl ${index === 1 ? colorStyles.teal : colorStyles.indigo}`}>
                <item.icon />
              </div>

              <div>
                <h3 className="text-lg font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#64748B] dark:text-[#94A3B8]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ALL FACILITIES */}
      <section id="all-facilities" className="px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="font-bold uppercase tracking-widest text-[#0D9488]">
              What We Offer
            </span>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Explore Our Facilities
            </h2>
            <p className="mt-4 leading-7 text-[#64748B] dark:text-[#94A3B8]">
              Discover the spaces, services, and resources designed to support
              academic excellence and personal development.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {facilities.map((facility, index) => (
              <article
                key={facility.number}
                style={{ animationDelay: `${(index % 3) * 120}ms` }}
                className="group relative animate-[fadeUp_0.8s_ease-out_both] overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white p-7 transition duration-500 hover:-translate-y-2 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-500/5 dark:border-[#334155] dark:bg-[#111827]"
              >
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-indigo-400/5 transition duration-500 group-hover:scale-150" />

                <div className="relative flex items-center justify-between">
                  <div className={`rounded-2xl p-4 text-2xl transition duration-300 group-hover:rotate-6 ${colorStyles[facility.color]}`}>
                    <facility.icon />
                  </div>

                  <span className="text-4xl font-black text-[#E2E8F0] dark:text-[#334155]">
                    {facility.number}
                  </span>
                </div>

                <div className="relative mt-7">
                  <span className="text-[10px] font-bold tracking-[0.18em] text-[#0D9488]">
                    {facility.category}
                  </span>

                  <h3 className="mt-2 text-xl font-bold transition group-hover:text-[#4F46E5] dark:group-hover:text-[#818CF8]">
                    {facility.title}
                  </h3>

                  <p className="mt-3 min-h-[84px] text-sm leading-7 text-[#64748B] dark:text-[#94A3B8]">
                    {facility.description}
                  </p>
                </div>

                <div className="relative mt-6 space-y-3 border-t border-[#E2E8F0] pt-5 dark:border-[#334155]">
                  {facility.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-2 text-sm text-[#475569] dark:text-[#CBD5E1]"
                    >
                      <LuCircleCheck className="shrink-0 text-[#0D9488]" />
                      {feature}
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* STUDENT EXPERIENCE */}
      <section className="bg-[#F1F5F9] px-5 py-24 dark:bg-[#111827] sm:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          <div>
            <span className="font-bold uppercase tracking-widest text-[#0D9488]">
              Beyond Academics
            </span>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              More Than Just
              <span className="text-[#4F46E5] dark:text-[#818CF8]"> Classrooms.</span>
            </h2>

            <p className="mt-6 leading-8 text-[#64748B] dark:text-[#94A3B8]">
              A great educational experience goes beyond textbooks. Students
              need opportunities to discover interests, build friendships,
              develop confidence, and prepare for the future.
            </p>

            <div className="mt-8 space-y-5">
              {[
                {
                  icon: LuUsers,
                  title: 'Collaborative Learning',
                  text: 'Work together and learn from one another.',
                },
                {
                  icon: LuAward,
                  title: 'Talent Development',
                  text: 'Discover and develop individual strengths.',
                },
                {
                  icon: LuClock,
                  title: 'Balanced Student Life',
                  text: 'Create a healthy balance between learning and activities.',
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="h-fit rounded-xl bg-indigo-100 p-3 text-xl text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-300">
                    <item.icon />
                  </div>

                  <div>
                    <h3 className="font-bold">{item.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-[#64748B] dark:text-[#94A3B8]">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-10">
              <div className="flex aspect-[4/5] flex-col justify-end rounded-3xl bg-gradient-to-br from-indigo-500 to-indigo-800 p-6 text-white shadow-xl transition duration-500 hover:-translate-y-2">
                <LuBookOpen className="mb-auto text-4xl" />
                <h3 className="text-xl font-bold">Learn</h3>
                <p className="mt-2 text-sm text-white/75">Knowledge opens doors.</p>
              </div>

              <div className="flex aspect-square flex-col justify-between rounded-3xl bg-[#0D9488] p-6 text-white shadow-xl transition duration-500 hover:-translate-y-2">
                <LuUsers className="text-4xl" />
                <h3 className="text-xl font-bold">Connect</h3>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex aspect-square flex-col justify-between rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-sm transition duration-500 hover:-translate-y-2 dark:border-[#334155] dark:bg-[#0B1120]">
                <LuStar className="text-4xl text-[#D97706]" />
                <h3 className="text-xl font-bold">Discover</h3>
                <p className="text-sm text-[#64748B] dark:text-[#94A3B8]">
                  Find your potential.
                </p>
              </div>

              <div className="flex aspect-[4/5] flex-col justify-end rounded-3xl bg-gradient-to-br from-teal-500 to-[#0F766E] p-6 text-white shadow-xl transition duration-500 hover:-translate-y-2">
                <LuAward className="mb-auto text-4xl" />
                <h3 className="text-xl font-bold">Achieve</h3>
                <p className="mt-2 text-sm text-white/75">
                  Make your goals happen.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-24 sm:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-gradient-to-r from-[#4338CA] via-[#4F46E5] to-[#0D9488] px-7 py-16 text-center text-white sm:px-14 sm:py-20">

          <div className="absolute -right-20 -top-28 h-72 w-72 rounded-full border-[35px] border-white/10" />
          <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full border-[35px] border-white/10" />

          <div className="relative">
            <span className="text-sm font-bold uppercase tracking-widest text-white/70">
              Experience Better Education
            </span>

            <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-extrabold sm:text-5xl">
              The Right Environment Makes All the Difference.
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-7 text-white/80">
              Have questions about our facilities? Get in touch with our team
              to learn more.
            </p>

            <Link
              href="/contact"
              className="group mt-9 inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 font-bold text-[#4338CA] shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-indigo-50"
            >
              Get in Touch
              <LuArrowRight className="transition group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* ANIMATIONS */}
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
          *,
          *::before,
          *::after {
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
