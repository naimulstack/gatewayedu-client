
"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  LuArrowRight,
  LuBookOpen,
  LuClock3,
  LuGraduationCap,
  LuSearch,
  LuRefreshCw,
  LuLoaderCircle,
  LuUsers,
} from "react-icons/lu";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function CoursesPage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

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

      const data = Array.isArray(payload)
        ? payload
        : payload?.courses ?? payload?.items ?? [];

      setCourses(data);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const categories = useMemo(() => {
    const uniqueCategories = [
      ...new Set(
        courses
          .map((course) =>
            typeof course.category === "object"
              ? course.category?.name
              : course.category
          )
          .filter(Boolean)
      ),
    ];

    return ["All", ...uniqueCategories];
  }, [courses]);

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const category =
        typeof course.category === "object"
          ? course.category?.name
          : course.category;

      const matchesCategory =
        selectedCategory === "All" ||
        category === selectedCategory;

      const searchText = search.toLowerCase();

      const matchesSearch =
        (course.title || course.name || "")
          .toLowerCase()
          .includes(searchText) ||
        (course.description || "")
          .toLowerCase()
          .includes(searchText) ||
        (category || "").toLowerCase().includes(searchText) ||
        (typeof course.instructor === "object"
          ? course.instructor?.name || ""
          : course.instructor || ""
        )
          .toLowerCase()
          .includes(searchText);

      return matchesCategory && matchesSearch;
    });
  }, [courses, search, selectedCategory]);

  return (
    <main className="min-h-screen bg-white dark:bg-[#0B1120]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-teal-50 dark:from-[#111827] dark:via-[#0B1120] dark:to-[#102A35]">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-indigo-200/40 blur-3xl dark:bg-indigo-500/10" />
        <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-teal-200/40 blur-3xl dark:bg-teal-500/10" />

        <div className="relative mx-auto max-w-7xl px-5 py-20 text-center sm:px-8 lg:py-28">
          <span className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
            <LuGraduationCap size={18} />
            Explore Our Learning Programs
          </span>

          <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
            Find the Right Course for Your{" "}
            <span className="text-indigo-600 dark:text-indigo-400">
              Future
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg dark:text-slate-300">
            Discover practical courses, learn from experienced instructors,
            and build the skills you need to achieve your goals.
          </p>

          <div className="mx-auto mt-9 flex max-w-xl items-center gap-3 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-indigo-100/50 dark:border-slate-700 dark:bg-slate-900 dark:shadow-none">
            <LuSearch className="ml-3 shrink-0 text-slate-400" size={22} />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search courses, skills or instructors..."
              className="w-full bg-transparent py-3 text-sm text-slate-800 outline-none placeholder:text-slate-400 dark:text-white"
            />

            <button
              type="button"
              onClick={() => setSearch("")}
              className="shrink-0 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              Clear
            </button>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-slate-600 dark:text-slate-300">
            <span className="flex items-center gap-2">
              <LuBookOpen className="text-indigo-600" />
              {courses.length}+ Courses
            </span>
            <span className="flex items-center gap-2">
              <LuUsers className="text-indigo-600" />
              Expert Instructors
            </span>
            <span className="flex items-center gap-2">
              <LuGraduationCap className="text-indigo-600" />
              Career-focused Learning
            </span>
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="font-semibold text-indigo-600 dark:text-indigo-400">
              OUR COURSES
            </p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
              Explore All Courses
            </h2>
            <p className="mt-3 text-slate-500 dark:text-slate-400">
              Find a course that matches your interests and career goals.
            </p>
          </div>

          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Showing{" "}
            <span className="font-bold text-indigo-600 dark:text-indigo-400">
              {filteredCourses.length}
            </span>{" "}
            of {courses.length} courses
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-8 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                selectedCategory === category
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-indigo-400"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Loading */}
        {loading && (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="animate-pulse overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800"
              >
                <div className="h-52 bg-slate-200 dark:bg-slate-800" />
                <div className="space-y-4 p-5">
                  <div className="h-4 w-1/3 rounded bg-slate-200 dark:bg-slate-800" />
                  <div className="h-6 rounded bg-slate-200 dark:bg-slate-800" />
                  <div className="h-4 rounded bg-slate-200 dark:bg-slate-800" />
                  <div className="h-10 rounded bg-slate-200 dark:bg-slate-800" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-12 text-center dark:border-red-900/50 dark:bg-red-950/20">
            <p className="font-semibold text-red-600 dark:text-red-400">
              {error}
            </p>
            <button
              onClick={fetchCourses}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700"
            >
              <LuRefreshCw size={17} />
              Try Again
            </button>
          </div>
        )}

        {/* Course Cards */}
        {!loading && !error && filteredCourses.length > 0 && (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course) => {
              const id = course._id;
              const title = course.title || course.name || "Untitled Course";
              const image =
                course.thumbnail ||
                course.image ||
                course.coverImage ||
                "/Images/course-placeholder.jpg";

              const instructor =
                typeof course.instructor === "object"
                  ? course.instructor?.name
                  : course.instructor;

              const category =
                typeof course.category === "object"
                  ? course.category?.name
                  : course.category;

              const lessons =
                course.lessons?.length ?? course.totalLessons ?? 0;

              return (
                <article
                  key={id}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100/50 dark:border-slate-800 dark:bg-[#111827] dark:hover:border-indigo-500/40 dark:hover:shadow-none"
                >
                  <Link
                    href={`/courses/${id}`}
                    className="relative block aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800"
                  >
                    <Image
                      src={image}
                      alt={title}
                      fill
                      unoptimized
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />

                    {category && (
                      <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-indigo-700 shadow-sm backdrop-blur dark:bg-slate-900/90 dark:text-indigo-300">
                        {category}
                      </span>
                    )}
                  </Link>

                  <div className="p-5">
                    <div className="flex items-center gap-4 text-xs font-medium text-slate-500 dark:text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <LuClock3 size={15} />
                        {course.duration || "Flexible"}
                      </span>

                      <span className="flex items-center gap-1.5">
                        <LuBookOpen size={15} />
                        {lessons} Lessons
                      </span>
                    </div>

                    <Link href={`/courses/${id}`}>
                      <h3 className="mt-4 line-clamp-2 min-h-[3.5rem] text-xl font-bold leading-7 text-slate-900 transition group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                        {title}
                      </h3>
                    </Link>

                    <p className="mt-3 line-clamp-2 min-h-12 text-sm leading-6 text-slate-500 dark:text-slate-400">
                      {course.description || "Explore this course and start learning today."}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
                      <div>
                        <p className="text-xs text-slate-400">Instructor</p>
                        <p className="mt-1 max-w-[150px] truncate text-sm font-semibold text-slate-800 dark:text-slate-200">
                          {instructor || "Expert Instructor"}
                        </p>
                      </div>

                      <p className="text-lg font-extrabold text-indigo-600 dark:text-indigo-400">
                        {Number(course.price || 0) === 0
                          ? "Free"
                          : `৳${Number(course.price).toLocaleString("en-BD")}`}
                      </p>
                    </div>

                    <Link
                      href={`/courses/${id}`}
                      className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-50 px-4 py-3 text-sm font-bold text-indigo-700 transition hover:bg-indigo-600 hover:text-white dark:bg-indigo-500/10 dark:text-indigo-300 dark:hover:bg-indigo-600 dark:hover:text-white"
                    >
                      View Course Details
                      <LuArrowRight size={17} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredCourses.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 px-5 py-16 text-center dark:border-slate-700">
            <LuSearch className="mx-auto text-4xl text-slate-400" />
            <h3 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
              No Courses Found
            </h3>
            <p className="mt-2 text-slate-500 dark:text-slate-400">
              Try another search term or category.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setSelectedCategory("All");
              }}
              className="mt-5 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700"
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
