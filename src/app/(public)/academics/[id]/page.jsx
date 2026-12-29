
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  LuArrowLeft,
  LuArrowRight,
  LuBookOpen,
  LuCalendarDays,
  LuClock3,
  LuGraduationCap,
  LuMapPin,
  LuCheck,
} from "react-icons/lu";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const formatDate = (date) => {
  if (!date) return "Not specified";

  return new Date(date).toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

export default function AcademicDetailsPage() {
  const { id } = useParams();

  const [academic, setAcademic] = useState(null);
  const [type, setType] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;

    const fetchAcademicDetails = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_URL}/api/v1/academics`,
          { cache: "no-store" }
        );

        if (!response.ok) {
          throw new Error("Failed to load academic details.");
        }

        const result = await response.json();

        const payload = result?.data ?? result;
        const data = Array.isArray(payload)
          ? payload[0]
          : payload?.academics ?? payload;

        if (!data) {
          throw new Error("Academic data not found.");
        }

        const program = data.programs?.items?.find(
          (item) => item._id === id
        );

        const department = data.departments?.items?.find(
          (item) => item._id === id
        );

        const calendar = data.academicCalendar?.items?.find(
          (item) => item._id === id
        );

        if (program) {
          setAcademic(program);
          setType("program");
        } else if (department) {
          setAcademic(department);
          setType("department");
        } else if (calendar) {
          setAcademic(calendar);
          setType("calendar");
        } else {
          throw new Error("The requested academic information was not found.");
        }
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchAcademicDetails();
  }, [id]);

  if (loading) {
    return (
      <main className="min-h-screen grid place-items-center bg-[var(--background)]">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-[var(--border)] border-t-[var(--primary)]" />
          <p className="mt-4 text-sm text-[var(--text-secondary)]">
            Loading academic details...
          </p>
        </div>
      </main>
    );
  }

  if (error || !academic) {
    return (
      <main className="min-h-[70vh] grid place-items-center px-5">
        <div className="max-w-md text-center">
          <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-2xl bg-red-50 text-red-500">
            <LuBookOpen size={30} />
          </div>

          <h1 className="text-2xl font-bold text-[var(--text-primary)]">
            Academic Information Not Found
          </h1>

          <p className="mt-3 text-[var(--text-secondary)]">
            {error || "The information you are looking for is unavailable."}
          </p>

          <Link
            href="/academics"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3 font-semibold text-white transition hover:opacity-90"
          >
            <LuArrowLeft size={18} />
            Back to Academics
          </Link>
        </div>
      </main>
    );
  }

  const isProgram = type === "program";
  const isDepartment = type === "department";
  const isCalendar = type === "calendar";

  const title = isCalendar
    ? academic.title
    : isProgram
      ? academic.name
      : academic.name;

  const categoryLabel = isProgram
    ? "Academic Program"
    : isDepartment
      ? "Academic Department"
      : "Academic Event";

  const image = academic.image;

  return (
    <main className="min-h-screen bg-[var(--background)]">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[var(--border)]">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[var(--primary)]/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-[var(--secondary)]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <Link
            href="/academics"
            className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-secondary)] transition hover:text-[var(--primary)]"
          >
            <LuArrowLeft size={17} />
            Back to Academics
          </Link>

          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--primary)]/20 bg-[var(--primary-soft)] px-4 py-2 text-sm font-semibold text-[var(--primary)]">
                {isProgram ? (
                  <LuGraduationCap size={17} />
                ) : isDepartment ? (
                  <LuBookOpen size={17} />
                ) : (
                  <LuCalendarDays size={17} />
                )}
                {categoryLabel}
              </span>

              <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-[var(--text-primary)] md:text-5xl lg:text-6xl">
                {title}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-[var(--text-secondary)] md:text-lg">
                {academic.description}
              </p>

              {isProgram && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {academic.level && (
                    <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm font-medium text-[var(--text-primary)]">
                      <LuGraduationCap className="text-[var(--primary)]" />
                      {academic.level}
                    </div>
                  )}

                  {academic.duration && (
                    <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm font-medium text-[var(--text-primary)]">
                      <LuClock3 className="text-[var(--primary)]" />
                      {academic.duration}
                    </div>
                  )}
                </div>
              )}

              {isCalendar && (
                <div className="mt-8 flex flex-wrap gap-3">
                  <span className="rounded-xl bg-[var(--primary-soft)] px-4 py-3 text-sm font-semibold text-[var(--primary)]">
                    {academic.category}
                  </span>
                  <span className="rounded-xl bg-[var(--secondary)]/10 px-4 py-3 text-sm font-semibold text-[var(--secondary)]">
                    {academic.status}
                  </span>
                </div>
              )}
            </div>

            <div className="relative">
              {image ? (
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[var(--border)] shadow-xl">
                  <Image
                    src={image}
                    alt={title}
                    fill
                    priority
                    unoptimized
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              ) : (
                <div className="grid aspect-[4/3] place-items-center rounded-3xl bg-[var(--muted)]">
                  <LuCalendarDays
                    size={90}
                    className="text-[var(--primary)]/40"
                  />
                </div>
              )}

              <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-lg sm:block">
                <div className="flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
                    <LuCheck size={23} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[var(--text-primary)]">
                      Academic Excellence
                    </p>
                    <p className="text-xs text-[var(--text-muted)]">
                      Learn and grow with us
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Details */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--primary)]">
              Overview
            </span>

            <h2 className="mt-3 text-3xl font-bold text-[var(--text-primary)]">
              About {title}
            </h2>

            <p className="mt-5 text-base leading-8 text-[var(--text-secondary)]">
              {academic.description}
            </p>

            {isCalendar && (
              <div className="mt-10 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8">
                <h3 className="text-xl font-bold text-[var(--text-primary)]">
                  Event Schedule
                </h3>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div className="rounded-xl bg-[var(--muted)] p-5">
                    <p className="text-sm text-[var(--text-muted)]">
                      Start Date
                    </p>
                    <p className="mt-2 font-bold text-[var(--text-primary)]">
                      {formatDate(academic.startDate)}
                    </p>
                  </div>

                  <div className="rounded-xl bg-[var(--muted)] p-5">
                    <p className="text-sm text-[var(--text-muted)]">
                      End Date
                    </p>
                    <p className="mt-2 font-bold text-[var(--text-primary)]">
                      {formatDate(academic.endDate)}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {isProgram && (
              <div className="mt-10 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8">
                <h3 className="text-xl font-bold text-[var(--text-primary)]">
                  Program Information
                </h3>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div className="rounded-xl bg-[var(--muted)] p-5">
                    <LuGraduationCap
                      size={23}
                      className="text-[var(--primary)]"
                    />
                    <p className="mt-3 text-sm text-[var(--text-muted)]">
                      Education Level
                    </p>
                    <p className="mt-1 font-bold text-[var(--text-primary)]">
                      {academic.level || "Not specified"}
                    </p>
                  </div>

                  <div className="rounded-xl bg-[var(--muted)] p-5">
                    <LuClock3
                      size={23}
                      className="text-[var(--primary)]"
                    />
                    <p className="mt-3 text-sm text-[var(--text-muted)]">
                      Program Duration
                    </p>
                    <p className="mt-1 font-bold text-[var(--text-primary)]">
                      {academic.duration || "Not specified"}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="h-fit rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm">
            <h3 className="text-lg font-bold text-[var(--text-primary)]">
              Quick Information
            </h3>

            <div className="mt-6 space-y-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Category
                </p>
                <p className="mt-1 font-semibold text-[var(--text-primary)]">
                  {categoryLabel}
                </p>
              </div>

              {isProgram && (
                <>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      Level
                    </p>
                    <p className="mt-1 font-semibold text-[var(--text-primary)]">
                      {academic.level || "Not specified"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      Duration
                    </p>
                    <p className="mt-1 font-semibold text-[var(--text-primary)]">
                      {academic.duration || "Not specified"}
                    </p>
                  </div>
                </>
              )}

              {isCalendar && (
                <>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      Status
                    </p>
                    <p className="mt-1 font-semibold text-[var(--text-primary)]">
                      {academic.status}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      Date
                    </p>
                    <p className="mt-1 font-semibold text-[var(--text-primary)]">
                      {formatDate(academic.startDate)}
                    </p>
                  </div>
                </>
              )}
            </div>

            <Link
              href="/contact"
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3 font-semibold text-white transition hover:opacity-90"
            >
              Contact Us
              <LuArrowRight size={18} />
            </Link>
          </aside>
        </div>

        <div className="mt-16 border-t border-[var(--border)] pt-8">
          <Link
            href="/academics"
            className="inline-flex items-center gap-2 font-semibold text-[var(--primary)] transition hover:gap-3"
          >
            <LuArrowLeft size={18} />
            Explore More Academics
          </Link>
        </div>
      </section>
    </main>
  );
}
