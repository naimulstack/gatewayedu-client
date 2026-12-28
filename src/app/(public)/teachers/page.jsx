
"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  LuSearch,
  LuArrowRight,
  LuBookOpen,
  LuGraduationCap,
  LuUsers,
  LuStar,
  LuBriefcaseBusiness,
  LuMail,
  LuMoveUpRight,
  LuFilter,
  LuX,
  LuLoaderCircle,
} from "react-icons/lu";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const departments = [
  "All Departments",
  "Science",
  "Technology",
  "Languages",
  "Business Studies",
  "Humanities",
  "Arts",
  "Sports",
];

export default function TeachersPage() {
  const [teachers, setTeachers] = useState([]);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All Departments");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        const response = await fetch(`${API_URL}/api/v1/teachers`);

        if (!response.ok) {
          throw new Error("Failed to fetch teachers");
        }

        const result = await response.json();

        const teacherData = Array.isArray(result)
          ? result
          : result.data || [];

        setTeachers(teacherData.filter((teacher) => teacher.isActive !== false));
      } catch (err) {
        console.error("Teachers fetching error:", err);
        setError("Unable to load teachers. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchTeachers();
  }, []);

  const filteredTeachers = useMemo(() => {
    return teachers.filter((teacher) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        teacher.name?.toLowerCase().includes(searchValue) ||
        teacher.designation?.toLowerCase().includes(searchValue) ||
        teacher.department?.toLowerCase().includes(searchValue) ||
        teacher.subjects?.some((subject) =>
          subject.toLowerCase().includes(searchValue)
        ) ||
        teacher.expertise?.some((skill) =>
          skill.toLowerCase().includes(searchValue)
        );

      const matchesDepartment =
        department === "All Departments" ||
        teacher.department === department;

      return matchesSearch && matchesDepartment;
    });
  }, [teachers, search, department]);

  const featuredTeachers = teachers.filter(
    (teacher) => teacher.isFeatured
  );

  return (
    <main className="overflow-hidden bg-[#F8FAFC] text-[#0F172A] dark:bg-[#0B1120] dark:text-[#F8FAFC]">

      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden px-5 pb-20 pt-24 sm:px-8 lg:pb-28 lg:pt-32">
        <div className="absolute -left-32 top-10 -z-10 h-80 w-80 animate-pulse rounded-full bg-indigo-400/20 blur-[100px]" />
        <div className="absolute -right-20 top-20 -z-10 h-80 w-80 animate-pulse rounded-full bg-teal-400/20 blur-[100px]" />

        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div className="animate-fade-up">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-[#4F46E5] dark:border-indigo-400/20 dark:bg-indigo-400/10 dark:text-indigo-300">
              <LuGraduationCap size={17} />
              Meet Our Educators
            </div>

            <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Learn From The
              <span className="block bg-gradient-to-r from-[#4F46E5] via-[#6366F1] to-[#0D9488] bg-clip-text text-transparent">
                Best Teachers
              </span>
              Shape Your Future.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 dark:text-slate-400 sm:text-lg">
              Meet our dedicated educators, industry experts, and passionate
              mentors who are committed to helping every student achieve
              their full potential.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#all-teachers"
                className="group inline-flex items-center gap-3 rounded-xl bg-[#4F46E5] px-6 py-3.5 font-semibold text-white shadow-lg shadow-indigo-500/20 transition duration-300 hover:-translate-y-1 hover:bg-[#4338CA]"
              >
                Explore Teachers
                <LuArrowRight className="transition group-hover:translate-x-1" />
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 font-semibold text-slate-700 transition hover:border-[#0D9488] hover:text-[#0D9488] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                Contact Us
                <LuMoveUpRight size={17} />
              </Link>
            </div>

            <div className="mt-12 grid max-w-lg grid-cols-3 gap-5 border-t border-slate-200 pt-7 dark:border-slate-700">
              <div>
                <h3 className="text-3xl font-extrabold text-[#4F46E5]">
                  {teachers.length}+
                </h3>
                <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                  Expert Teachers
                </p>
              </div>
              <div>
                <h3 className="text-3xl font-extrabold text-[#0D9488]">
                  {new Set(teachers.map((t) => t.department)).size}+
                </h3>
                <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                  Departments
                </p>
              </div>
              <div>
                <h3 className="text-3xl font-extrabold text-amber-500">
                  4.8/5
                </h3>
                <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                  Average Rating
                </p>
              </div>
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="relative mx-auto w-full max-w-lg animate-float">
            <div className="absolute -inset-5 rounded-[3rem] bg-gradient-to-br from-indigo-400/20 to-teal-400/20 blur-2xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white p-5 shadow-2xl shadow-indigo-900/10 dark:border-slate-700 dark:bg-[#111827]">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#0D9488]">
                    Our Teaching Community
                  </p>
                  <h3 className="mt-1 text-xl font-bold">
                    Inspiring Excellence
                  </h3>
                </div>
                <div className="rounded-xl bg-indigo-50 p-3 text-[#4F46E5] dark:bg-indigo-400/10 dark:text-indigo-300">
                  <LuGraduationCap size={25} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {teachers.slice(0, 4).map((teacher, index) => (
                  <div
                    key={teacher._id}
                    className={`group relative overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800 ${
                      index === 0 ? "col-span-2" : ""
                    }`}
                  >
                    <div className={`${index === 0 ? "h-48" : "h-36"} relative`}>
                      <Image
                        src={teacher.image || "/Images/teacher-placeholder.png"}
                        alt={teacher.name}
                        fill
                        sizes="(max-width: 640px) 100vw, 300px"
                        className="object-cover transition duration-700 group-hover:scale-110"
                        unoptimized
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-3 text-white">
                        <p className="font-bold">{teacher.name}</p>
                        <p className="text-xs text-white/80">
                          {teacher.designation}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
                {teachers.length === 0 && (
                  <div className="col-span-2 flex h-64 items-center justify-center rounded-2xl bg-indigo-50 text-sm text-indigo-600 dark:bg-slate-800 dark:text-indigo-300">
                    Discover our teaching community
                  </div>
                )}
              </div>

              <div className="mt-4 flex items-center gap-3 rounded-xl bg-[#F0FDFA] p-4 dark:bg-teal-400/10">
                <div className="rounded-full bg-teal-100 p-2 text-[#0D9488] dark:bg-teal-400/20">
                  <LuStar size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800 dark:text-white">
                    Dedicated to Your Success
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Quality education starts with great teachers.
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -left-7 top-1/3 hidden animate-bounce rounded-2xl border border-slate-100 bg-white p-4 shadow-xl dark:border-slate-700 dark:bg-slate-900 sm:block">
              <LuBookOpen className="text-[#4F46E5]" size={25} />
              <p className="mt-1 text-xs font-bold">Quality Learning</p>
            </div>

            <div className="absolute -right-7 bottom-24 hidden animate-pulse rounded-2xl border border-slate-100 bg-white p-4 shadow-xl dark:border-slate-700 dark:bg-slate-900 sm:block">
              <LuUsers className="text-[#0D9488]" size={25} />
              <p className="mt-1 text-xs font-bold">Student Focused</p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED TEACHERS */}
      {featuredTeachers.length > 0 && (
        <section className="px-5 py-20 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
              <div>
                <p className="font-bold uppercase tracking-widest text-[#0D9488]">
                  Meet the best
                </p>
                <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                  Featured Educators
                </h2>
                <p className="mt-3 text-slate-500 dark:text-slate-400">
                  Meet the educators making a difference every day.
                </p>
              </div>

              <a
                href="#all-teachers"
                className="inline-flex items-center gap-2 font-semibold text-[#4F46E5] transition hover:gap-3 dark:text-indigo-400"
              >
                View All Teachers <LuArrowRight />
              </a>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {featuredTeachers.slice(0, 4).map((teacher) => (
                <TeacherCard key={teacher._id} teacher={teacher} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ALL TEACHERS */}
      <section
        id="all-teachers"
        className="bg-slate-100/80 px-5 py-20 dark:bg-[#111827]/60 sm:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="font-bold uppercase tracking-widest text-[#0D9488]">
              Our Faculty
            </span>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Meet All Our Teachers
            </h2>
            <p className="mt-4 leading-7 text-slate-500 dark:text-slate-400">
              Find the right mentor for your learning journey.
            </p>
          </div>

          {/* SEARCH AND FILTER */}
          <div className="mb-10 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-[#111827] md:flex-row">
            <div className="relative flex-1">
              <LuSearch
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                size={20}
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by teacher, subject or expertise..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-10 text-sm outline-none transition focus:border-[#4F46E5] focus:ring-2 focus:ring-indigo-500/10 dark:border-slate-700 dark:bg-slate-900"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
                  aria-label="Clear search"
                >
                  <LuX size={18} />
                </button>
              )}
            </div>

            <div className="relative md:w-64">
              <LuFilter
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                size={18}
              />
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-[#4F46E5] dark:border-slate-700 dark:bg-slate-900"
              >
                {departments.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* LOADING */}
          {loading && (
            <div className="flex min-h-64 items-center justify-center">
              <div className="text-center">
                <LuLoaderCircle className="mx-auto animate-spin text-[#4F46E5]" size={38} />
                <p className="mt-3 text-sm text-slate-500">
                  Loading teachers...
                </p>
              </div>
            </div>
          )}

          {/* ERROR */}
          {!loading && error && (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center text-red-600 dark:border-red-900 dark:bg-red-950/30">
              {error}
            </div>
          )}

          {/* TEACHER CARDS */}
          {!loading && !error && filteredTeachers.length > 0 && (
            <>
              <div className="mb-6 flex items-center justify-between">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Showing{" "}
                  <strong className="text-slate-900 dark:text-white">
                    {filteredTeachers.length}
                  </strong>{" "}
                  teachers
                </p>
                <button
                  onClick={() => {
                    setSearch("");
                    setDepartment("All Departments");
                  }}
                  className="text-sm font-semibold text-[#4F46E5] hover:underline dark:text-indigo-400"
                >
                  Clear Filters
                </button>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredTeachers.map((teacher) => (
                  <TeacherCard key={teacher._id} teacher={teacher} />
                ))}
              </div>
            </>
          )}

          {/* EMPTY STATE */}
          {!loading && !error && filteredTeachers.length === 0 && (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center dark:border-slate-700 dark:bg-[#111827]">
              <LuSearch className="mx-auto text-slate-400" size={42} />
              <h3 className="mt-4 text-xl font-bold">No Teachers Found</h3>
              <p className="mt-2 text-sm text-slate-500">
                Try another name, subject or department.
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setDepartment("All Departments");
                }}
                className="mt-6 rounded-xl bg-[#4F46E5] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#4338CA]"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="relative isolate overflow-hidden px-5 py-24 sm:px-8">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#4F46E5] via-[#5148D9] to-[#0D9488]" />
        <div className="absolute -right-20 -top-32 -z-10 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 -z-10 h-80 w-80 rounded-full bg-teal-300/20 blur-3xl" />

        <div className="mx-auto max-w-4xl text-center text-white">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
            <LuGraduationCap size={34} />
          </div>
          <h2 className="text-3xl font-extrabold sm:text-5xl">
            Ready to Start Your Learning Journey?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-8 text-indigo-100">
            Connect with experienced educators and discover a learning
            experience designed to help you grow.
          </p>
          <Link
            href="/courses"
            className="mt-9 inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 font-bold text-[#4F46E5] shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-indigo-50"
          >
            Explore Our Courses
            <LuArrowRight />
          </Link>
        </div>
      </section>

      {/* ANIMATIONS */}
      <style jsx global>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(35px);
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

        .animate-fade-up {
          animation: fadeUp 0.9s ease-out both;
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        html {
          scroll-behavior: smooth;
        }

        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>
    </main>
  );
}

// TEACHER CARD
function TeacherCard({ teacher }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-500 hover:-translate-y-2 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/10 dark:border-slate-700 dark:bg-[#111827] dark:hover:border-indigo-400/40">
      {/* IMAGE */}
      <div className="relative h-64 overflow-hidden bg-slate-100 dark:bg-slate-800">
        <Image
          src={teacher.image || "/Images/teacher-placeholder.png"}
          alt={teacher.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition duration-700 group-hover:scale-110"
          unoptimized
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-70" />

        {teacher.isFeatured && (
          <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-amber-400 px-3 py-1.5 text-xs font-bold text-slate-900 shadow">
            <LuStar size={13} fill="currentColor" />
            Featured
          </span>
        )}

        <span className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
          {teacher.department || "Faculty"}
        </span>
      </div>

      {/* DETAILS */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold transition group-hover:text-[#4F46E5] dark:group-hover:text-indigo-400">
              {teacher.name}
            </h3>
            <p className="mt-1 text-sm font-medium text-[#0D9488]">
              {teacher.designation}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-1 rounded-lg bg-amber-50 px-2 py-1 text-xs font-bold text-amber-600 dark:bg-amber-400/10 dark:text-amber-400">
            <LuStar size={13} fill="currentColor" />
            {teacher.rating || "N/A"}
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <LuBriefcaseBusiness size={16} className="text-[#4F46E5]" />
          {teacher.experience || 0} Years Experience
        </div>

        <div className="mt-4 border-t border-slate-100 pt-4 dark:border-slate-700">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
            Subjects
          </p>

          <div className="flex flex-wrap gap-2">
            {(teacher.subjects || []).slice(0, 3).map((subject, index) => (
              <span
                key={`${subject}-${index}`}
                className="rounded-lg bg-indigo-50 px-2.5 py-1.5 text-xs font-medium text-[#4F46E5] dark:bg-indigo-400/10 dark:text-indigo-300"
              >
                {subject}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-700">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <LuUsers size={15} />
            {teacher.totalStudents || 0} Students
          </div>

          <Link
            href={`/teachers/${teacher._id}`}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#4F46E5] transition group-hover:gap-3 dark:text-indigo-400"
          >
            View Profile
            <LuArrowRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}
