
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  LuArrowLeft,
  LuArrowRight,
  LuGraduationCap,
  LuBriefcaseBusiness,
  LuStar,
  LuUsers,
  LuBookOpen,
  LuMail,
  LuPhone,
  LuMapPin,
  LuCalendarDays,
  LuAward,
  LuGlobe,
  LuLinkedin,
  LuFacebook,
  LuGithub,
  LuLoaderCircle,
  LuUserRound,
  LuCircleCheck,
  LuClock,
} from "react-icons/lu";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function TeacherDetailsPage() {
  const { id } = useParams();

  const [teacher, setTeacher] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;

    const fetchTeacher = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_URL}/api/v1/teachers/${id}`
        );

        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? "Teacher not found"
              : "Failed to load teacher profile"
          );
        }

        const result = await response.json();

        setTeacher(result.data || result);
      } catch (err) {
        console.error("Teacher details error:", err);
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchTeacher();
  }, [id]);

  if (loading) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[#F8FAFC] dark:bg-[#0B1120]">
        <div className="text-center">
          <LuLoaderCircle
            size={42}
            className="mx-auto animate-spin text-[#4F46E5]"
          />
          <p className="mt-4 text-sm font-medium text-slate-500">
            Loading teacher profile...
          </p>
        </div>
      </main>
    );
  }

  if (error || !teacher) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[#F8FAFC] px-5 dark:bg-[#0B1120]">
        <div className="max-w-md rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-xl dark:border-slate-700 dark:bg-[#111827]">
          <LuUserRound
            size={48}
            className="mx-auto text-slate-400"
          />
          <h2 className="mt-5 text-2xl font-bold">
            Teacher Not Found
          </h2>
          <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
            {error || "We couldn't find this teacher's profile."}
          </p>
          <Link
            href="/teachers"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#4F46E5] px-6 py-3 font-semibold text-white transition hover:bg-[#4338CA]"
          >
            <LuArrowLeft size={18} />
            Back to Teachers
          </Link>
        </div>
      </main>
    );
  }

  const image =
    teacher.image || "/Images/teacher-placeholder.png";

  const subjects = teacher.subjects || [];
  const expertise = teacher.expertise || [];
  const education = teacher.education || [];

  return (
    <main className="overflow-hidden bg-[#F8FAFC] text-[#0F172A] dark:bg-[#0B1120] dark:text-[#F8FAFC]">

      {/* HERO / PROFILE HEADER */}
      <section className="relative isolate overflow-hidden px-5 pb-20 pt-24 sm:px-8">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-50 via-[#F8FAFC] to-teal-50 dark:from-indigo-950/30 dark:via-[#0B1120] dark:to-teal-950/20" />

        <div className="absolute -left-32 top-0 -z-10 h-80 w-80 rounded-full bg-indigo-400/20 blur-[100px]" />
        <div className="absolute -right-20 bottom-0 -z-10 h-80 w-80 rounded-full bg-teal-400/20 blur-[100px]" />

        <div className="mx-auto max-w-7xl">

          <Link
            href="/teachers"
            className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-[#4F46E5] dark:text-slate-400"
          >
            <LuArrowLeft size={18} />
            Back to All Teachers
          </Link>

          <div className="grid items-center gap-12 lg:grid-cols-[360px_1fr]">

            {/* PROFILE IMAGE */}
            <div className="group relative mx-auto w-full max-w-sm animate-profile">
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[#4F46E5] to-[#0D9488] opacity-20 blur-xl transition group-hover:opacity-40" />

              <div className="relative overflow-hidden rounded-[2rem] border-4 border-white bg-slate-200 shadow-2xl dark:border-slate-700 dark:bg-slate-800">
                <div className="relative h-[420px] w-full">
                  <Image
                    src={image}
                    alt={teacher.name}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 360px"
                    className="object-cover transition duration-700 group-hover:scale-105"
                    unoptimized
                  />
                </div>
              </div>

              {teacher.isFeatured && (
                <div className="absolute -right-4 top-8 flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-3 text-sm font-bold text-slate-900 shadow-lg">
                  <LuStar size={17} fill="currentColor" />
                  Featured Teacher
                </div>
              )}

              <div className="absolute -bottom-5 -left-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl dark:border-slate-700 dark:bg-[#111827]">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-teal-50 p-3 text-[#0D9488] dark:bg-teal-400/10">
                    <LuGraduationCap size={25} />
                  </div>
                  <div>
                    <p className="text-lg font-extrabold">
                      {teacher.experience || 0}+
                    </p>
                    <p className="text-xs text-slate-500">
                      Years Experience
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* PROFILE INTRO */}
            <div className="animate-profile space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#4F46E5] dark:border-indigo-400/20 dark:bg-indigo-400/10 dark:text-indigo-300">
                <LuGraduationCap size={16} />
                {teacher.department || "Faculty"}
              </div>

              <div>
                <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                  {teacher.name}
                </h1>

                <p className="mt-4 text-xl font-semibold text-[#0D9488]">
                  {teacher.designation}
                </p>

                <p className="mt-3 text-base text-slate-500 dark:text-slate-400">
                  {teacher.qualification}
                </p>
              </div>

              <p className="max-w-2xl leading-8 text-slate-600 dark:text-slate-400">
                {teacher.bio || "Dedicated educator committed to helping students achieve academic excellence."}
              </p>

              {/* STATS */}
              <div className="grid grid-cols-3 gap-3 border-y border-slate-200 py-6 dark:border-slate-700 sm:gap-6">
                <div>
                  <div className="flex items-center gap-2 text-amber-500">
                    <LuStar fill="currentColor" />
                    <span className="text-xl font-extrabold">
                      {teacher.rating || "N/A"}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-slate-500">
                    Rating
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-[#4F46E5]">
                    <LuUsers />
                    <span className="text-xl font-extrabold">
                      {teacher.totalStudents || 0}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-slate-500">
                    Students
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-[#0D9488]">
                    <LuBookOpen />
                    <span className="text-xl font-extrabold">
                      {teacher.totalCourses || 0}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-slate-500">
                    Courses
                  </p>
                </div>
              </div>

              {/* CONTACT BUTTONS */}
              <div className="flex flex-wrap gap-3">
                {teacher.email && (
                  <a
                    href={`mailto:${teacher.email}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#4F46E5] px-5 py-3 font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:-translate-y-1 hover:bg-[#4338CA]"
                  >
                    <LuMail size={18} />
                    Contact Teacher
                  </a>
                )}

                {teacher.phone && (
                  <a
                    href={`tel:${teacher.phone}`}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 font-semibold text-slate-700 transition hover:border-[#0D9488] hover:text-[#0D9488] dark:border-slate-700 dark:bg-[#111827] dark:text-slate-200"
                  >
                    <LuPhone size={18} />
                    Call Teacher
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN DETAILS */}
      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_350px]">

          {/* LEFT CONTENT */}
          <div className="space-y-8">

            {/* ABOUT */}
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:shadow-lg dark:border-slate-700 dark:bg-[#111827] sm:p-9">
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-indigo-50 p-3 text-[#4F46E5] dark:bg-indigo-400/10 dark:text-indigo-300">
                  <LuUserRound size={23} />
                </div>
                <h2 className="text-2xl font-extrabold">
                  About {teacher.name}
                </h2>
              </div>

              <p className="leading-8 text-slate-600 dark:text-slate-400">
                {teacher.bio || "No biography available."}
              </p>

              {teacher.teachingPhilosophy && (
                <div className="mt-7 rounded-2xl border-l-4 border-[#0D9488] bg-teal-50 p-5 dark:bg-teal-400/10">
                  <h3 className="font-bold text-[#0D9488]">
                    Teaching Philosophy
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
                    {teacher.teachingPhilosophy}
                  </p>
                </div>
              )}
            </div>

            {/* SUBJECTS */}
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-700 dark:bg-[#111827] sm:p-9">
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-teal-50 p-3 text-[#0D9488] dark:bg-teal-400/10">
                  <LuBookOpen size={23} />
                </div>
                <h2 className="text-2xl font-extrabold">
                  Subjects & Expertise
                </h2>
              </div>

              <h3 className="mb-3 text-sm font-bold text-slate-500">
                TEACHING SUBJECTS
              </h3>

              <div className="flex flex-wrap gap-3">
                {subjects.length > 0 ? (
                  subjects.map((subject, index) => (
                    <span
                      key={`${subject}-${index}`}
                      className="rounded-xl bg-indigo-50 px-4 py-2.5 text-sm font-semibold text-[#4F46E5] transition hover:-translate-y-1 dark:bg-indigo-400/10 dark:text-indigo-300"
                    >
                      {subject}
                    </span>
                  ))
                ) : (
                  <p className="text-sm text-slate-500">No subjects added.</p>
                )}
              </div>

              <h3 className="mb-3 mt-8 text-sm font-bold text-slate-500">
                AREAS OF EXPERTISE
              </h3>

              <div className="grid gap-3 sm:grid-cols-2">
                {expertise.length > 0 ? (
                  expertise.map((skill, index) => (
                    <div
                      key={`${skill}-${index}`}
                      className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900"
                    >
                      <LuCircleCheck
                        size={19}
                        className="shrink-0 text-[#0D9488]"
                      />
                      <span className="text-sm font-medium">{skill}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-500">
                    No expertise information available.
                  </p>
                )}
              </div>
            </div>

            {/* EDUCATION */}
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-700 dark:bg-[#111827] sm:p-9">
              <div className="mb-8 flex items-center gap-3">
                <div className="rounded-xl bg-amber-50 p-3 text-amber-600 dark:bg-amber-400/10 dark:text-amber-400">
                  <LuGraduationCap size={23} />
                </div>
                <h2 className="text-2xl font-extrabold">
                  Education Background
                </h2>
              </div>

              {education.length > 0 ? (
                <div className="space-y-7">
                  {education.map((item, index) => (
                    <div
                      key={`${item.degree}-${index}`}
                      className="relative border-l-2 border-indigo-100 pb-2 pl-7 last:border-transparent dark:border-indigo-400/20"
                    >
                      <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full border-4 border-[#4F46E5] bg-white dark:bg-[#111827]" />

                      <h3 className="font-bold text-slate-900 dark:text-white">
                        {item.degree}
                      </h3>
                      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                        {item.institution}
                      </p>
                      <span className="mt-3 inline-flex items-center gap-2 rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-bold text-[#4F46E5] dark:bg-indigo-400/10 dark:text-indigo-300">
                        <LuCalendarDays size={14} />
                        {item.year}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-500">
                  Education details are not available.
                </p>
              )}
            </div>
          </div>

          {/* RIGHT SIDEBAR */}
          <aside className="space-y-6">

            {/* QUICK INFORMATION */}
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-700 dark:bg-[#111827]">
              <h2 className="mb-6 text-xl font-extrabold">
                Teacher Information
              </h2>

              <div className="space-y-5">
                <InfoItem
                  icon={<LuBriefcaseBusiness />}
                  label="Experience"
                  value={`${teacher.experience || 0} Years`}
                />

                <InfoItem
                  icon={<LuAward />}
                  label="Qualification"
                  value={teacher.qualification}
                />

                <InfoItem
                  icon={<LuGraduationCap />}
                  label="Department"
                  value={teacher.department}
                />

                <InfoItem
                  icon={<LuCalendarDays />}
                  label="Joining Date"
                  value={
                    teacher.joiningDate
                      ? new Date(teacher.joiningDate).toLocaleDateString(
                          "en-GB",
                          {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          }
                        )
                      : "Not available"
                  }
                />

                <InfoItem
                  icon={<LuClock />}
                  label="Availability"
                  value={teacher.availability || "Not specified"}
                />

                <InfoItem
                  icon={<LuMapPin />}
                  label="Location"
                  value={
                    [teacher.address?.city, teacher.address?.country]
                      .filter(Boolean)
                      .join(", ") || "Not available"
                  }
                />
              </div>
            </div>

            {/* CONTACT INFORMATION */}
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-700 dark:bg-[#111827]">
              <h2 className="mb-6 text-xl font-extrabold">
                Contact Information
              </h2>

              {teacher.email && (
                <a
                  href={`mailto:${teacher.email}`}
                  className="mb-5 flex items-start gap-3 text-sm text-slate-600 transition hover:text-[#4F46E5] dark:text-slate-400"
                >
                  <LuMail className="mt-0.5 shrink-0 text-[#4F46E5]" size={19} />
                  <span className="break-all">{teacher.email}</span>
                </a>
              )}

              {teacher.phone && (
                <a
                  href={`tel:${teacher.phone}`}
                  className="flex items-center gap-3 text-sm text-slate-600 transition hover:text-[#0D9488] dark:text-slate-400"
                >
                  <LuPhone className="shrink-0 text-[#0D9488]" size={19} />
                  {teacher.phone}
                </a>
              )}
            </div>

            {/* SOCIAL LINKS */}
            {teacher.socialLinks &&
              Object.values(teacher.socialLinks).some(Boolean) && (
                <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-700 dark:bg-[#111827]">
                  <h2 className="mb-5 text-xl font-extrabold">
                    Connect With Teacher
                  </h2>

                  <div className="flex flex-wrap gap-3">
                    {teacher.socialLinks.linkedin && (
                      <SocialLink
                        href={teacher.socialLinks.linkedin}
                        icon={<LuLinkedin />}
                        label="LinkedIn"
                      />
                    )}
                    {teacher.socialLinks.facebook && (
                      <SocialLink
                        href={teacher.socialLinks.facebook}
                        icon={<LuFacebook />}
                        label="Facebook"
                      />
                    )}
                    {teacher.socialLinks.github && (
                      <SocialLink
                        href={teacher.socialLinks.github}
                        icon={<LuGithub />}
                        label="GitHub"
                      />
                    )}
                  </div>
                </div>
              )}
          </aside>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="px-5 pb-20 sm:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#4F46E5] to-[#0D9488] px-7 py-14 text-center text-white sm:px-14">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

          <div className="relative">
            <h2 className="text-3xl font-extrabold sm:text-4xl">
              Explore More Expert Teachers
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-7 text-indigo-100">
              Discover our talented educators and find the right mentor for
              your academic journey.
            </p>

            <Link
              href="/teachers"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-7 py-3.5 font-bold text-[#4F46E5] transition hover:-translate-y-1 hover:bg-indigo-50"
            >
              View All Teachers
              <LuArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* ANIMATIONS */}
      <style jsx global>{`
        @keyframes profileEnter {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-profile {
          animation: profileEnter 0.8s ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
          }
        }
      `}</style>
    </main>
  );
}

// REUSABLE INFORMATION ITEM
function InfoItem({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div className="rounded-xl bg-indigo-50 p-2.5 text-[#4F46E5] dark:bg-indigo-400/10 dark:text-indigo-300">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs font-medium text-slate-400">{label}</p>
        <p className="mt-1 break-words text-sm font-semibold text-slate-800 dark:text-slate-200">
          {value || "Not available"}
        </p>
      </div>
    </div>
  );
}

// SOCIAL LINK
function SocialLink({ href, icon, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:-translate-y-1 hover:border-[#4F46E5] hover:bg-indigo-50 hover:text-[#4F46E5] dark:border-slate-700 dark:text-slate-300 dark:hover:bg-indigo-400/10 dark:hover:text-indigo-300"
    >
      {icon}
    </a>
  );
}
