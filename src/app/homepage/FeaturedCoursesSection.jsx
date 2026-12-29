
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  LuArrowRight,
  LuArrowUpRight,
  LuBookOpen,
  LuClock3,
  LuGraduationCap,
  LuUsers,
  LuRefreshCw,
} from "react-icons/lu";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function FeaturedCoursesSection() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_URL}/api/v1/courses`);

        if (!response.ok) {
          throw new Error("Failed to load courses.");
        }

        const result = await response.json();

        const payload = result?.data ?? result;

        const courseList = Array.isArray(payload)
          ? payload
          : payload?.courses ?? payload?.items ?? [];

        setCourses(courseList.slice(0, 6));
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  return (
    <section className="bg-white py-20 dark:bg-[#111827] lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-xs font-bold uppercase tracking-widest text-indigo-600 dark:border-indigo-400/20 dark:bg-indigo-500/10 dark:text-indigo-400">
              Explore Courses
            </span>

            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-white">
              Discover Our
              <span className="text-indigo-600 dark:text-indigo-400">
                {" "}Featured Courses
              </span>
            </h2>

            <p className="mt-5 text-base leading-7 text-slate-600 dark:text-slate-400">
              Explore carefully designed courses and develop the knowledge
              and skills you need for your academic and professional future.
            </p>
          </div>

          <Link
            href="/courses"
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-indigo-700"
          >
            View All Courses
            <LuArrowRight size={18} />
          </Link>
        </div>

        {/* Loading */}
        {loading && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800"
              >
                <div className="h-52 animate-pulse bg-slate-200 dark:bg-slate-800" />
                <div className="space-y-4 p-6">
                  <div className="h-4 w-1/3 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                  <div className="h-6 w-3/4 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                  <div className="h-4 w-full animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                  <div className="h-4 w-1/2 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center dark:border-red-900/40 dark:bg-red-950/20">
            <p className="font-semibold text-red-600 dark:text-red-400">
              {error}
            </p>

            <button
              onClick={() => window.location.reload()}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-700"
            >
              <LuRefreshCw size={16} />
              Try Again
            </button>
          </div>
        )}

        {/* Empty */}
        {!loading && !error && courses.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 py-16 text-center dark:border-slate-700">
            <LuBookOpen className="mx-auto text-4xl text-slate-400" />
            <h3 className="mt-4 text-xl font-bold text-slate-800 dark:text-white">
              No Courses Available
            </h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              New courses will be available soon.
            </p>
          </div>
        )}

        {/* Course Cards */}
        {!loading && !error && courses.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => {
              const id = course._id;
              const title = course.title || course.name || "Untitled Course";
              const image =
                course.thumbnail ||
                course.image ||
                course.coverImage ||
                "/Images/course-placeholder.jpg";

              const description =
                course.description || "Explore this course and start learning.";

              const instructor =
                typeof course.instructor === "object"
                  ? course.instructor?.name
                  : course.instructor;

              return (
                <article
                  key={id}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-2 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-500/5 dark:border-slate-800 dark:bg-[#0B1120] dark:hover:border-indigo-500/50"
                >
                  {/* Image */}
                  <Link
                    href={`/courses/${id}`}
                    className="relative block h-56 overflow-hidden bg-slate-100 dark:bg-slate-800"
                  >
                    <Image
                      src={image}
                      alt={title}
                      fill
                      unoptimized
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />

                    <div className="absolute left-4 top-4">
                      <span className="rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-indigo-600 shadow-sm">
                        {course.category?.name ||
                          course.category ||
                          "Featured"}
                      </span>
                    </div>

                    <div className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-indigo-600 shadow-lg transition group-hover:bg-indigo-600 group-hover:text-white">
                      <LuArrowUpRight size={20} />
                    </div>
                  </Link>

                  {/* Content */}
                  <div className="p-6">
                    <div className="mb-4 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500 dark:text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <LuClock3 size={15} />
                        {course.duration || "Self-paced"}
                      </span>

                      <span className="flex items-center gap-1.5">
                        <LuBookOpen size={15} />
                        {course.lessons?.length ??
                          course.totalLessons ??
                          "Multiple"}{" "}
                        Lessons
                      </span>
                    </div>

                    <Link href={`/courses/${id}`}>
                      <h3 className="line-clamp-2 text-xl font-bold text-slate-900 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                        {title}
                      </h3>
                    </Link>

                    <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                      {description}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5 dark:border-slate-800">
                      <div className="flex min-w-0 items-center gap-2">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                          <LuGraduationCap size={18} />
                        </div>

                        <div className="min-w-0">
                          <p className="text-[10px] font-medium text-slate-400">
                            Instructor
                          </p>
                          <p className="truncate text-sm font-bold text-slate-700 dark:text-slate-200">
                            {instructor || "GateWayEdu Instructor"}
                          </p>
                        </div>
                      </div>

                      <div className="shrink-0 text-right">
                        <p className="text-[10px] font-medium text-slate-400">
                          Course Fee
                        </p>
                        <p className="text-base font-extrabold text-indigo-600 dark:text-indigo-400">
                          {course.price === 0
                            ? "Free"
                            : course.price != null
                              ? `৳${course.price}`
                              : "Contact Us"}
                        </p>
                      </div>
                    </div>

                    <Link
                      href={`/courses/${id}`}
                      className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-indigo-200 py-3 text-sm font-bold text-indigo-600 transition hover:border-indigo-600 hover:bg-indigo-600 hover:text-white dark:border-indigo-500/30 dark:text-indigo-400 dark:hover:border-indigo-600 dark:hover:text-white"
                    >
                      Explore Course
                      <LuArrowRight size={17} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
