
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  LuArrowLeft,
  LuBookOpen,
  LuClock3,
  LuGraduationCap,
  LuUsers,
  LuCheck,
  LuLoaderCircle,
  LuRefreshCw,
  LuPlay,
  LuAward,
  LuCalendarDays,
} from "react-icons/lu";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function CourseDetailsPage() {
  const { id } = useParams();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;

    const fetchCourse = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_URL}/api/v1/courses/${id}`
        );

        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? "Course not found."
              : "Failed to load course."
          );
        }

        const result = await response.json();
        const payload = result?.data ?? result;

        const data = Array.isArray(payload)
          ? payload[0]
          : payload?.course ?? payload;

        if (!data?._id) {
          throw new Error("Course not found.");
        }

        setCourse(data);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id]);

  if (loading) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-white dark:bg-[#0B1120]">
        <div className="flex flex-col items-center gap-3">
          <LuLoaderCircle className="animate-spin text-4xl text-indigo-600" />
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Loading course details...
          </p>
        </div>
      </main>
    );
  }

  if (error || !course) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-white px-5 dark:bg-[#0B1120]">
        <div className="max-w-md text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500 dark:bg-red-500/10">
            <LuBookOpen size={30} />
          </div>

          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Course Not Found
          </h2>

          <p className="mt-2 text-slate-500 dark:text-slate-400">
            {error || "The course you are looking for does not exist."}
          </p>

          <Link
            href="/courses"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700"
          >
            <LuArrowLeft size={18} />
            Back to Courses
          </Link>
        </div>
      </main>
    );
  }

  const title = course.title || course.name || "Untitled Course";
  const thumbnail =
    course.thumbnail ||
    course.image ||
    course.coverImage ||
    "/Images/course-placeholder.jpg";

  const instructor =
    typeof course.instructor === "object"
      ? course.instructor?.name
      : course.instructor;

  const lessons =
    course.lessons?.length ?? course.totalLessons ?? 0;

  const duration = course.duration || "Not specified";
  const price = Number(course.price || 0);

  const features = [
    "Lifetime access to course materials",
    "Learn at your own pace",
    "Practical lessons and exercises",
    "Expert instructor guidance",
    "Certificate upon completion",
  ];

  return (
    <main className="min-h-screen bg-white pb-20 dark:bg-[#0B1120]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-teal-50 dark:from-[#111827] dark:via-[#0B1120] dark:to-[#102A35]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:py-24">
          <div>
            <Link
              href="/courses"
              className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 transition hover:gap-3 dark:text-indigo-400"
            >
              <LuArrowLeft size={18} />
              All Courses
            </Link>

            <span className="mb-5 inline-flex rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
              {course.category?.name || course.category || "Course"}
            </span>

            <h1 className="text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-white">
              {title}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 dark:text-slate-300">
              {course.description || "Explore this course and start learning today."}
            </p>

            <div className="mt-8 flex flex-wrap gap-5 text-sm text-slate-600 dark:text-slate-300">
              <span className="flex items-center gap-2">
                <LuClock3 className="text-indigo-600" size={18} />
                {duration}
              </span>

              <span className="flex items-center gap-2">
                <LuBookOpen className="text-indigo-600" size={18} />
                {lessons} Lessons
              </span>

              <span className="flex items-center gap-2">
                <LuGraduationCap className="text-indigo-600" size={18} />
                Beginner Friendly
              </span>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#enroll"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700"
              >
                Enroll Now
                <LuPlay size={18} />
              </a>

              <a
                href="#overview"
                className="rounded-xl border border-slate-300 px-7 py-3.5 font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-white dark:hover:bg-slate-800"
              >
                Course Overview
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-slate-100 shadow-2xl dark:bg-slate-800">
              <Image
                src={thumbnail}
                alt={title}
                fill
                unoptimized
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            <div className="absolute -bottom-5 -left-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl sm:-left-6 dark:border-slate-700 dark:bg-slate-900">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
                  <LuGraduationCap size={23} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Instructor
                  </p>
                  <p className="font-bold text-slate-900 dark:text-white">
                    {instructor || "Expert Instructor"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Content */}
      <section
        id="overview"
        className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_360px]"
      >
        <div>
          <div>
            <p className="font-semibold text-indigo-600 dark:text-indigo-400">
              COURSE OVERVIEW
            </p>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">
              About This Course
            </h2>

            <p className="mt-5 whitespace-pre-line leading-8 text-slate-600 dark:text-slate-300">
              {course.description || "Course description will be available soon."}
            </p>
          </div>

          <div className="mt-12">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              What You Will Get
            </h2>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 p-4 dark:border-slate-800"
                >
                  <LuCheck
                    className="mt-0.5 shrink-0 text-emerald-500"
                    size={20}
                  />
                  <span className="text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 rounded-2xl bg-indigo-50 p-6 dark:bg-indigo-500/10">
            <div className="flex items-center gap-3">
              <LuAward className="text-indigo-600 dark:text-indigo-400" size={28} />
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Earn a Certificate
              </h3>
            </div>

            <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">
              Complete the course and demonstrate your learning progress to
              earn a certificate of completion.
            </p>
          </div>
        </div>

        {/* Enrollment Card */}
        <aside id="enroll">
          <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-[#111827]">
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Course Price
            </p>

            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold text-slate-900 dark:text-white">
                ৳{price.toLocaleString("en-BD")}
              </span>
              {price === 0 && (
                <span className="font-semibold text-emerald-600">
                  Free
                </span>
              )}
            </div>

            <div className="my-6 space-y-4 border-y border-slate-200 py-6 dark:border-slate-700">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                  <LuClock3 size={18} />
                  Duration
                </span>
                <span className="font-semibold text-slate-900 dark:text-white">
                  {duration}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                  <LuBookOpen size={18} />
                  Lessons
                </span>
                <span className="font-semibold text-slate-900 dark:text-white">
                  {lessons}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                  <LuUsers size={18} />
                  Instructor
                </span>
                <span className="max-w-[140px] truncate font-semibold text-slate-900 dark:text-white">
                  {instructor || "Expert"}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                  <LuCalendarDays size={18} />
                  Access
                </span>
                <span className="font-semibold text-slate-900 dark:text-white">
                  Lifetime
                </span>
              </div>
            </div>

            <button
              type="button"
              disabled
              className="w-full cursor-not-allowed rounded-xl bg-indigo-600 px-5 py-3.5 font-semibold text-white opacity-60"
              title="Enrollment will be available after student authentication is connected."
            >
              Enrollment Coming Soon
            </button>

            <p className="mt-4 text-center text-xs leading-5 text-slate-500 dark:text-slate-400">
              Sign in as a student to enroll when registration becomes available.
            </p>
          </div>
        </aside>
      </section>
    </main>
  );
}
