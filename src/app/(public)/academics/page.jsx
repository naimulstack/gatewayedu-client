
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  LuArrowRight,
  LuArrowUpRight,
  LuBookOpen,
  LuGraduationCap,
  LuUsers,
  LuAward,
  LuCalendarDays,
  LuClock,
  LuCheck,
  LuSparkles,
  LuLibrary,
  LuFileText,
  LuClipboardList,
  LuChevronRight,
  LuRefreshCw,
  LuCircleAlert,
  LuAtom,
  LuBriefcaseBusiness,
  LuFlaskConical,
} from "react-icons/lu";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const highlightIcons = [
  LuAward,
  LuUsers,
  LuBookOpen,
  LuSparkles,
];

const statisticIcons = [
  LuGraduationCap,
  LuBookOpen,
  LuUsers,
  LuLibrary,
];

const resourceIcons = [
  LuLibrary,
  LuFileText,
  LuCalendarDays,
  LuAward,
];

const programIcons = {
  Atom: LuAtom,
  BriefcaseBusiness: LuBriefcaseBusiness,
  BookOpen: LuBookOpen,
};

const getStatusStyle = (status) => {
  switch (status) {
    case "UPCOMING":
      return "bg-blue-50 text-blue-700 border-blue-100";
    case "ONGOING":
      return "bg-green-50 text-green-700 border-green-100";
    case "COMPLETED":
      return "bg-gray-100 text-gray-600 border-gray-200";
    case "CANCELLED":
      return "bg-red-50 text-red-600 border-red-100";
    default:
      return "bg-indigo-50 text-indigo-600 border-indigo-100";
  }
};

const formatDate = (date) => {
  if (!date) return "Date not available";

  return new Date(date).toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const getDetailsHref = (item) =>
  item?._id ? `/academics/${item._id}` : "/academics";

export default function AcademicsPage() {
  const [academics, setAcademics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAcademics = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/api/v1/academics`,
        { cache: "no-store" }
      );

      if (!response.ok) {
        throw new Error("Failed to load academic information.");
      }

      const result = await response.json();

      const payload = result?.data ?? result;

      const data = Array.isArray(payload)
        ? payload[0]
        : payload?.academics ?? payload;

      if (!data) {
        throw new Error("Academic information not found.");
      }

      setAcademics(data);
    } catch (err) {
      setError(
        err.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAcademics();
  }, []);

  // Loading
  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-4 bg-slate-50">
        <div className="w-14 h-14 rounded-2xl bg-indigo-100 flex items-center justify-center">
          <LuGraduationCap className="text-3xl text-indigo-600 animate-pulse" />
        </div>

        <p className="text-sm font-medium text-slate-500">
          Loading academic information...
        </p>
      </div>
    );
  }

  // Error
  if (error || !academics) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-5 bg-slate-50">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-3xl p-8 text-center shadow-sm">
          <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center mx-auto mb-5">
            <LuCircleAlert className="text-2xl text-red-500" />
          </div>

          <h2 className="text-xl font-bold text-slate-900">
            Unable to Load Academics
          </h2>

          <p className="text-sm text-slate-500 mt-2 mb-6">
            {error || "Academic information is currently unavailable."}
          </p>

          <button
            onClick={fetchAcademics}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
          >
            <LuRefreshCw />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const {
    hero,
    overview,
    statistics = [],
    programs,
    departments,
    academicCalendar,
    examination,
    learningResources,
    notices,
    cta,
  } = academics;

  return (
    <main className="bg-white text-slate-900 overflow-hidden">

      {/* HERO SECTION */}
      {hero && (
        <section className="relative bg-[#0B1120] text-white">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-40 -right-20 w-[500px] h-[500px] bg-indigo-600/20 blur-[130px] rounded-full" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-teal-500/10 blur-[120px] rounded-full" />
          </div>

          <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28 grid lg:grid-cols-2 gap-14 items-center">
            <div>
              {hero.badge && (
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-indigo-400/30 bg-indigo-400/10 text-indigo-300 text-sm font-semibold mb-7">
                  <LuSparkles />
                  {hero.badge}
                </div>
              )}

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.15] tracking-tight">
                {hero.title}
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-8 mt-7 max-w-xl">
                {hero.description}
              </p>

              <div className="flex flex-wrap gap-4 mt-9">
                {hero.primaryButton && (
                  <Link
                    href={hero.primaryButton.href || "/programs"}
                    className="inline-flex items-center gap-3 px-7 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition shadow-lg shadow-indigo-600/20"
                  >
                    {hero.primaryButton.label}
                    <LuArrowRight />
                  </Link>
                )}

                {hero.secondaryButton && (
                  <Link
                    href={hero.secondaryButton.href || "#calendar"}
                    className="inline-flex items-center gap-3 px-7 py-4 rounded-xl border border-white/20 hover:bg-white/10 font-bold transition"
                  >
                    {hero.secondaryButton.label}
                    <LuCalendarDays />
                  </Link>
                )}
              </div>
            </div>

            {hero.image && (
              <div className="relative">
                <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-indigo-500/30 to-teal-400/20 blur-2xl" />

                <div className="relative h-[320px] sm:h-[420px] rounded-[2rem] overflow-hidden border border-white/10 bg-slate-800">
                  <Image
                    src={hero.image}
                    alt={hero.title || "Academic education"}
                    fill
                    priority
                    unoptimized
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120]/80 via-transparent to-transparent" />

                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/20">
                      <LuGraduationCap className="text-2xl text-indigo-300" />
                      <span className="font-semibold text-sm">
                        {hero.badge}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* STATISTICS */}
      {statistics.length > 0 && (
        <section className="relative z-10 bg-white">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {statistics.map((item, index) => {
                const Icon =
                  statisticIcons[index % statisticIcons.length];

                return (
                  <div
                    key={item._id || item.label}
                    className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-500/5 transition"
                  >
                    <div className="w-11 h-11 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-5">
                      <Icon className="text-xl" />
                    </div>

                    <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
                      {item.value}
                    </h3>

                    <p className="text-sm text-slate-500 mt-2 font-medium">
                      {item.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* OVERVIEW */}
      {overview && (
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid lg:grid-cols-2 gap-14 items-center">
              <div>
                <span className="text-indigo-600 font-bold text-sm uppercase tracking-[0.2em]">
                  About Our Academics
                </span>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight mt-5">
                  {overview.title}
                </h2>

                <p className="text-slate-500 leading-8 mt-7 text-base sm:text-lg">
                  {overview.description}
                </p>

                <div className="flex items-center gap-3 mt-8 text-indigo-600 font-semibold">
                  <span className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center">
                    <LuCheck />
                  </span>
                  {overview.highlights?.length || 0} Academic Highlights
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                {overview.highlights?.map((item, index) => {
                  const Icon =
                    highlightIcons[index % highlightIcons.length];

                  return (
                    <div
                      key={item._id || item.title}
                      className="p-6 rounded-2xl border border-slate-200 bg-white hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/5 transition group"
                    >
                      <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition">
                        <Icon className="text-xl" />
                      </div>

                      <h3 className="font-bold text-lg mt-5">
                        {item.title}
                      </h3>

                      <p className="text-sm text-slate-500 leading-7 mt-3">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* PROGRAMS */}
      {programs && (
        <section id="programs" className="py-20 lg:py-28 bg-slate-50">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-12">
              <div>
                <span className="text-indigo-600 font-bold text-sm uppercase tracking-[0.2em]">
                  Learning Opportunities
                </span>

                <h2 className="text-3xl sm:text-4xl font-extrabold mt-4">
                  {programs.title}
                </h2>

                <p className="text-slate-500 mt-4 max-w-2xl leading-7">
                  {programs.description}
                </p>
              </div>

              <Link
                href="/programs"
                className="inline-flex items-center gap-2 text-indigo-600 font-bold hover:gap-4 transition-all"
              >
                View All Programs
                <LuArrowRight />
              </Link>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
              {programs.items?.map((item) => {
                const Icon =
                  programIcons[item.icon] || LuGraduationCap;

                return (
                  <Link
                    href={getDetailsHref(item)}
                    key={item._id || item.slug}
                    className="group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-500/10 transition"
                  >
                    <div className="relative h-56 bg-slate-200 overflow-hidden">
                      {item.image && (
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          unoptimized
                          className="object-cover group-hover:scale-105 transition duration-700"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                      )}

                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />

                      <span className="absolute bottom-4 left-5 px-3 py-1.5 rounded-lg bg-white/90 text-indigo-700 text-xs font-bold">
                        {item.level}
                      </span>

                      <div className="absolute top-4 right-4 w-11 h-11 rounded-xl bg-white/90 text-indigo-600 flex items-center justify-center">
                        <Icon size={22} />
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="text-xl font-bold group-hover:text-indigo-600 transition">
                          {item.name}
                        </h3>

                        <LuArrowUpRight className="text-xl text-slate-400 group-hover:text-indigo-600 transition shrink-0" />
                      </div>

                      <p className="text-sm text-slate-500 leading-7 mt-4">
                        {item.description}
                      </p>

                      <div className="flex items-center gap-2 text-sm font-medium text-slate-500 mt-6 pt-5 border-t border-slate-100">
                        <LuClock className="text-indigo-600" />
                        {item.duration}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* DEPARTMENTS */}
      {departments && (
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-indigo-600 font-bold text-sm uppercase tracking-[0.2em]">
                Academic Departments
              </span>

              <h2 className="text-3xl sm:text-4xl font-extrabold mt-4">
                {departments.title}
              </h2>

              <p className="text-slate-500 leading-7 mt-4">
                {departments.description}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {departments.items?.map((item) => (
                <Link
                  href={getDetailsHref(item)}
                  key={item._id || item.slug}
                  className="group rounded-2xl overflow-hidden border border-slate-200 hover:border-indigo-300 hover:shadow-xl transition"
                >
                  <div className="relative h-48 bg-slate-100 overflow-hidden">
                    {item.image && (
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        unoptimized
                        className="object-cover group-hover:scale-110 transition duration-700"
                        sizes="(max-width: 768px) 50vw, 25vw"
                      />
                    )}
                  </div>

                  <div className="p-5">
                    <h3 className="font-bold text-lg group-hover:text-indigo-600 transition">
                      {item.name}
                    </h3>

                    <p className="text-sm text-slate-500 leading-6 mt-3">
                      {item.description}
                    </p>

                    <div className="flex items-center gap-2 text-indigo-600 font-semibold text-sm mt-5">
                      Explore Department
                      <LuChevronRight />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ACADEMIC CALENDAR */}
      {academicCalendar && (
        <section
          id="calendar"
          className="py-20 lg:py-28 bg-[#0B1120] text-white"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-12">
              <span className="text-indigo-400 font-bold text-sm uppercase tracking-[0.2em]">
                Important Dates
              </span>

              <h2 className="text-3xl sm:text-4xl font-extrabold mt-4">
                {academicCalendar.title}
              </h2>

              <p className="text-slate-400 mt-4 leading-7">
                {academicCalendar.description}
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-5">
              {academicCalendar.items?.map((item) => (
                <Link
                  href={getDetailsHref(item)}
                  key={item._id || item.title}
                  className="block p-6 sm:p-7 rounded-2xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] hover:border-indigo-400/40 transition group"
                >
                  <div className="flex items-center justify-between gap-3 flex-wrap">
                    <span className="text-xs font-bold tracking-wider text-indigo-300 uppercase">
                      {item.category}
                    </span>

                    <span
                      className={`px-3 py-1 rounded-full border text-[10px] font-bold ${getStatusStyle(
                        item.status
                      )}`}
                    >
                      {item.status}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold mt-6 group-hover:text-indigo-300 transition">
                    {item.title}
                  </h3>

                  <p className="text-sm text-slate-400 leading-7 mt-3">
                    {item.description}
                  </p>

                  <div className="flex items-center gap-2 text-sm text-slate-300 mt-6 pt-5 border-t border-white/10">
                    <LuCalendarDays className="text-indigo-400 shrink-0" />

                    <span>
                      {formatDate(item.startDate)}
                      {item.startDate &&
                        item.endDate &&
                        new Date(item.startDate).getTime() !==
                          new Date(item.endDate).getTime() &&
                        ` — ${formatDate(item.endDate)}`}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mt-5 text-sm font-semibold text-indigo-300">
                    View Details
                    <LuArrowUpRight />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* EXAMINATION */}
      {examination && (
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid lg:grid-cols-2 gap-14 items-center">
              <div>
                <span className="text-indigo-600 font-bold text-sm uppercase tracking-[0.2em]">
                  Assessment System
                </span>

                <h2 className="text-3xl sm:text-4xl font-extrabold mt-4 leading-tight">
                  {examination.title}
                </h2>

                <p className="text-slate-500 leading-8 mt-5">
                  {examination.description}
                </p>

                <div className="mt-9 space-y-5">
                  {examination.methods?.map((item, index) => (
                    <div
                      key={item._id || item.title}
                      className="flex gap-4 items-start"
                    >
                      <div className="shrink-0 w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                        {index + 1}
                      </div>

                      <div>
                        <h3 className="font-bold">
                          {item.title}
                        </h3>

                        <p className="text-sm text-slate-500 mt-2 leading-6">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-700 p-8 sm:p-12 text-white overflow-hidden">
                <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full border-[35px] border-white/10" />

                <LuGraduationCap className="text-5xl text-indigo-200 mb-8" />

                <h3 className="text-3xl sm:text-4xl font-extrabold leading-tight relative">
                  {examination.title}
                </h3>

                <p className="text-indigo-100 leading-7 mt-6 relative">
                  {examination.description}
                </p>

                <div className="mt-9 inline-flex items-center gap-3 font-bold">
                  {examination.methods?.length || 0} Assessment Methods
                  <LuArrowRight />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* LEARNING RESOURCES */}
      {learningResources && (
        <section className="py-20 lg:py-28 bg-slate-50">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-indigo-600 font-bold text-sm uppercase tracking-[0.2em]">
                Learn Beyond Classrooms
              </span>

              <h2 className="text-3xl sm:text-4xl font-extrabold mt-4">
                {learningResources.title}
              </h2>

              <p className="text-slate-500 leading-7 mt-4">
                {learningResources.description}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {learningResources.items?.map((item, index) => {
                const Icon =
                  resourceIcons[index % resourceIcons.length];

                return (
                  <Link
                    href={item.href || "/"}
                    key={item._id || item.title}
                    className="group bg-white p-7 rounded-2xl border border-slate-200 hover:border-indigo-300 hover:shadow-xl transition"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition">
                      <Icon className="text-2xl" />
                    </div>

                    <span className="block text-[10px] uppercase tracking-widest font-bold text-indigo-600 mt-6">
                      {item.type}
                    </span>

                    <h3 className="text-lg font-bold mt-2">
                      {item.title}
                    </h3>

                    <p className="text-sm text-slate-500 leading-7 mt-3">
                      {item.description}
                    </p>

                    <div className="flex items-center gap-2 text-sm font-bold text-indigo-600 mt-6">
                      Explore Resource
                      <LuArrowRight className="group-hover:translate-x-1 transition" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* NOTICES */}
      {notices && (
        <section className="py-14">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 p-7 sm:p-10 rounded-3xl border border-indigo-100 bg-indigo-50/60">
              <div>
                <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm">
                  <LuClipboardList />
                  Academic Updates
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold mt-3">
                  {notices.title}
                </h2>

                <p className="text-slate-500 mt-3 leading-7">
                  {notices.description}
                </p>
              </div>

              <Link
                href={notices.href || "/notices"}
                className="shrink-0 inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition"
              >
                View All Notices
                <LuArrowRight />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      {cta && (
        <section className="py-20 lg:py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-indigo-700 via-indigo-600 to-violet-700 p-8 sm:p-14 lg:p-16 text-white">
              <div className="absolute -right-20 -top-28 w-96 h-96 rounded-full border-[55px] border-white/10" />
              <div className="absolute -left-20 -bottom-40 w-80 h-80 rounded-full bg-white/5 blur-2xl" />

              <div className="relative max-w-3xl">
                <div className="inline-flex items-center gap-2 text-indigo-100 font-bold text-sm mb-6">
                  <LuSparkles />
                  Your Future Starts Here
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
                  {cta.title}
                </h2>

                <p className="text-indigo-100 leading-8 mt-6 max-w-2xl">
                  {cta.description}
                </p>

                <div className="flex flex-wrap gap-4 mt-9">
                  {cta.primaryButton && (
                    <Link
                      href={cta.primaryButton.href || "/programs"}
                      className="inline-flex items-center gap-3 px-7 py-4 rounded-xl bg-white text-indigo-700 font-bold hover:bg-indigo-50 transition"
                    >
                      {cta.primaryButton.label}
                      <LuArrowRight />
                    </Link>
                  )}

                  {cta.secondaryButton && (
                    <Link
                      href={cta.secondaryButton.href || "/contact"}
                      className="inline-flex items-center gap-3 px-7 py-4 rounded-xl border border-white/30 hover:bg-white/10 font-bold transition"
                    >
                      {cta.secondaryButton.label}
                      <LuArrowUpRight />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
