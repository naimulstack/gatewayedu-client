
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  LuArrowRight,
  LuCalendarDays,
  LuClock,
  LuMapPin,
  LuSearch,
  LuUsers,
  LuTicket,
  LuSparkles,
  LuCalendarCheck,
  LuLoaderCircle,
  LuFilter,
  LuArrowUpRight,
  LuMic,
} from "react-icons/lu";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const categories = [
  "ALL",
  "ACADEMIC",
  "CULTURAL",
  "SPORTS",
  "WORKSHOP",
  "SEMINAR",
  "COMPETITION",
  "OTHER",
];

const categoryColors = {
  ACADEMIC: "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300",
  CULTURAL: "bg-pink-100 text-pink-700 dark:bg-pink-500/15 dark:text-pink-300",
  SPORTS: "bg-orange-100 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300",
  WORKSHOP: "bg-teal-100 text-teal-700 dark:bg-teal-500/15 dark:text-teal-300",
  SEMINAR: "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300",
  COMPETITION: "bg-purple-100 text-purple-700 dark:bg-purple-500/15 dark:text-purple-300",
  OTHER: "bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300",
};

const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

const formatDay = (date) =>
  new Date(date).toLocaleDateString("en-US", {
    day: "2-digit",
  });

const formatMonth = (date) =>
  new Date(date).toLocaleDateString("en-US", {
    month: "short",
  });

const EventCard = ({ event }) => {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-2 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-500/10 dark:border-slate-800 dark:bg-[#111827] dark:hover:border-indigo-500/50">
      <div className="relative h-56 overflow-hidden bg-slate-100 dark:bg-slate-800">
        <Image
          src={event.thumbnail || "/Images/event-placeholder.jpg"}
          alt={event.title}
          fill
          unoptimized
          className="object-cover transition duration-700 group-hover:scale-110"
        />

        <div className="absolute left-4 top-4">
          <span
            className={`rounded-lg px-3 py-1.5 text-xs font-bold ${categoryColors[event.category] || categoryColors.OTHER}`}
          >
            {event.category}
          </span>
        </div>

        {event.isFeatured && (
          <div className="absolute right-4 top-4 flex items-center gap-1 rounded-lg bg-amber-400 px-3 py-1.5 text-xs font-bold text-slate-900">
            <LuSparkles size={13} />
            Featured
          </div>
        )}

        <div className="absolute bottom-4 left-4 flex h-14 w-14 flex-col items-center justify-center rounded-xl bg-white text-center shadow-lg dark:bg-[#111827]">
          <span className="text-xl font-extrabold text-indigo-600 dark:text-indigo-400">
            {formatDay(event.startDate)}
          </span>
          <span className="text-[10px] font-bold uppercase text-slate-500">
            {formatMonth(event.startDate)}
          </span>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <LuCalendarDays size={15} />
          {formatDate(event.startDate)}
          {event.endDate &&
            new Date(event.startDate).toDateString() !==
              new Date(event.endDate).toDateString() && (
              <> — {formatDate(event.endDate)}</>
            )}
        </div>

        <h3 className="line-clamp-2 min-h-14 text-xl font-bold transition group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
          {event.title}
        </h3>

        <p className="mt-3 line-clamp-2 min-h-12 text-sm leading-6 text-slate-500 dark:text-slate-400">
          {event.shortDescription || event.description}
        </p>

        <div className="mt-5 space-y-3 border-t border-slate-100 pt-5 dark:border-slate-800">
          <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
            <LuClock className="shrink-0 text-indigo-500" size={16} />
            {event.startTime} - {event.endTime}
          </div>

          <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
            <LuMapPin className="shrink-0 text-indigo-500" size={16} />
            <span className="line-clamp-1">
              {event.location?.venue}, {event.location?.city}
            </span>
          </div>

          {event.isRegistrationRequired && (
            <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
              <LuUsers className="shrink-0 text-indigo-500" size={16} />
              {event.registeredParticipants || 0}
              {event.maxParticipants
                ? ` / ${event.maxParticipants} Participants`
                : " Registered"}
            </div>
          )}
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5 dark:border-slate-800">
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${
              event.status === "UPCOMING"
                ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"
                : event.status === "ONGOING"
                  ? "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400"
                  : event.status === "COMPLETED"
                    ? "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300"
                    : "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400"
            }`}
          >
            {event.status}
          </span>

          <Link
            href={`/events/${event._id}`}
            className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 transition hover:gap-3 dark:text-indigo-400"
          >
            View Details
            <LuArrowRight size={17} />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [activeStatus, setActiveStatus] = useState("ALL");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_URL}/api/v1/events`);

        if (!response.ok) {
          throw new Error("Failed to fetch events");
        }

        const result = await response.json();

        const eventData = Array.isArray(result)
          ? result
          : result.data || [];

        setEvents(
          eventData.filter((event) => event.isPublished === true)
        );
      } catch (err) {
        console.error("Events fetching error:", err);
        setError("Unable to load events. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const featuredEvent = useMemo(
    () =>
      events.find(
        (event) =>
          event.isFeatured &&
          event.status !== "CANCELLED"
      ),
    [events]
  );

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesCategory =
        activeCategory === "ALL" ||
        event.category === activeCategory;

      const matchesStatus =
        activeStatus === "ALL" ||
        event.status === activeStatus;

      const matchesSearch = [
        event.title,
        event.description,
        event.category,
        event.location?.city,
        event.location?.venue,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      return (
        matchesCategory &&
        matchesStatus &&
        matchesSearch &&
        event._id !== featuredEvent?._id
      );
    });
  }, [events, activeCategory, activeStatus, search, featuredEvent]);

  const upcomingCount = events.filter(
    (event) => event.status === "UPCOMING"
  ).length;

  const ongoingCount = events.filter(
    (event) => event.status === "ONGOING"
  ).length;

  return (
    <main className="overflow-hidden bg-[#F8FAFC] text-[#0F172A] dark:bg-[#0B1120] dark:text-[#F8FAFC]">

      {/* Hero */}
      <section className="relative px-5 pb-20 pt-28 sm:px-8 lg:pt-36">
        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-indigo-500/10 blur-[100px]" />
        <div className="absolute -right-32 top-20 h-80 w-80 rounded-full bg-teal-500/10 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-bold text-indigo-600 dark:border-indigo-400/20 dark:bg-indigo-400/10 dark:text-indigo-300">
            <LuCalendarCheck size={16} />
            Discover What's Happening
          </span>

          <h1 className="mx-auto mt-7 max-w-4xl text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-7xl">
            Explore Our{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-indigo-500 to-teal-500 bg-clip-text text-transparent">
              Events
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-400 sm:text-lg">
            Discover exciting events, workshops, seminars, competitions,
            and memorable experiences happening at GateWayEdu.
          </p>

          <div className="mx-auto mt-10 grid max-w-2xl grid-cols-3 gap-3 sm:gap-5">
            {[
              { value: events.length, label: "Total Events" },
              { value: upcomingCount, label: "Upcoming" },
              { value: ongoingCount, label: "Ongoing" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-[#111827]/80 sm:p-6"
              >
                <h3 className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400 sm:text-3xl">
                  {stat.value}
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Event */}
      {!loading && featuredEvent && (
        <section className="px-5 pb-20 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-7 flex items-center gap-2">
              <LuSparkles className="text-amber-500" size={21} />
              <h2 className="text-2xl font-extrabold">Featured Event</h2>
            </div>

            <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-indigo-500/5 dark:border-slate-800 dark:bg-[#111827] lg:grid-cols-2">
              <div className="relative min-h-[280px] overflow-hidden bg-slate-100 dark:bg-slate-800 lg:min-h-[430px]">
                <Image
                  src={featuredEvent.thumbnail || "/Images/event-placeholder.jpg"}
                  alt={featuredEvent.title}
                  fill
                  unoptimized
                  className="object-cover transition duration-700 hover:scale-105"
                />
                <div className="absolute left-5 top-5 rounded-lg bg-amber-400 px-4 py-2 text-xs font-extrabold text-slate-900">
                  ✦ FEATURED EVENT
                </div>
              </div>

              <div className="flex flex-col justify-center p-7 sm:p-10">
                <span className="w-fit rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300">
                  {featuredEvent.category}
                </span>

                <h3 className="mt-5 text-2xl font-extrabold leading-tight sm:text-4xl">
                  {featuredEvent.title}
                </h3>

                <p className="mt-5 line-clamp-4 leading-7 text-slate-600 dark:text-slate-400">
                  {featuredEvent.shortDescription || featuredEvent.description}
                </p>

                <div className="mt-7 space-y-4">
                  <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                    <LuCalendarDays className="text-indigo-500" size={19} />
                    {formatDate(featuredEvent.startDate)}
                  </div>

                  <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                    <LuClock className="text-indigo-500" size={19} />
                    {featuredEvent.startTime} - {featuredEvent.endTime}
                  </div>

                  <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                    <LuMapPin className="text-indigo-500" size={19} />
                    {featuredEvent.location?.venue},{" "}
                    {featuredEvent.location?.city}
                  </div>
                </div>

                <Link
                  href={`/events/${featuredEvent._id}`}
                  className="mt-8 inline-flex w-fit items-center gap-3 rounded-xl bg-indigo-600 px-7 py-3.5 font-bold text-white shadow-lg shadow-indigo-600/20 transition hover:-translate-y-1 hover:bg-indigo-700"
                >
                  Explore Event
                  <LuArrowUpRight size={19} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* All Events */}
      <section className="px-5 pb-24 sm:px-8">
        <div className="mx-auto max-w-7xl">

          <div className="mb-9">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
              What's happening
            </span>

            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              All Events
            </h2>

            <p className="mt-3 text-slate-500 dark:text-slate-400">
              Find the perfect event and be part of the experience.
            </p>
          </div>

          {/* Search */}
          <div className="mb-7 flex flex-col gap-4 lg:flex-row">
            <div className="relative flex-1">
              <LuSearch
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                size={19}
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search events by name, category or location..."
                className="w-full rounded-xl border border-slate-200 bg-white py-4 pl-12 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 dark:border-slate-800 dark:bg-[#111827]"
              />
            </div>

            <select
              value={activeStatus}
              onChange={(e) => setActiveStatus(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-5 py-4 text-sm font-semibold outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-[#111827]"
            >
              <option value="ALL">All Status</option>
              <option value="UPCOMING">Upcoming</option>
              <option value="ONGOING">Ongoing</option>
              <option value="COMPLETED">Completed</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </div>

          {/* Category Filter */}
          <div className="mb-9 flex flex-wrap items-center gap-3">
            <LuFilter className="text-slate-400" size={19} />

            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                  activeCategory === category
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-400 dark:hover:text-indigo-400"
                }`}
              >
                {category === "ALL"
                  ? "All Categories"
                  : category.charAt(0) + category.slice(1).toLowerCase()}
              </button>
            ))}
          </div>

          {/* Loading */}
          {loading && (
            <div className="flex min-h-[300px] flex-col items-center justify-center">
              <LuLoaderCircle className="animate-spin text-indigo-600" size={40} />
              <p className="mt-4 text-sm text-slate-500">
                Loading events...
              </p>
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center dark:border-red-500/20 dark:bg-red-500/10">
              <p className="font-semibold text-red-600 dark:text-red-400">
                {error}
              </p>
              <button
                onClick={() => window.location.reload()}
                className="mt-4 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-bold text-white"
              >
                Try Again
              </button>
            </div>
          )}

          {/* Events Grid */}
          {!loading && !error && filteredEvents.length > 0 && (
            <>
              <div className="mb-6 flex items-center justify-between">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Showing{" "}
                  <span className="font-bold text-indigo-600 dark:text-indigo-400">
                    {filteredEvents.length}
                  </span>{" "}
                  events
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredEvents.map((event) => (
                  <EventCard key={event._id} event={event} />
                ))}
              </div>
            </>
          )}

          {/* Empty State */}
          {!loading && !error && filteredEvents.length === 0 && (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-5 py-20 text-center dark:border-slate-700 dark:bg-[#111827]">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                <LuCalendarDays size={30} />
              </div>

              <h3 className="mt-6 text-xl font-bold">
                No Events Found
              </h3>

              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Try changing your search or category filters.
              </p>

              <button
                onClick={() => {
                  setSearch("");
                  setActiveCategory("ALL");
                  setActiveStatus("ALL");
                }}
                className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-indigo-700"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-24 sm:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-700 via-indigo-600 to-teal-600 px-6 py-14 text-center text-white sm:px-12">
          <div className="absolute -right-20 -top-32 h-72 w-72 rounded-full border-[40px] border-white/10" />
          <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full border-[40px] border-white/10" />

          <div className="relative">
            <LuMic className="mx-auto mb-5" size={36} />
            <h2 className="text-3xl font-extrabold sm:text-4xl">
              Be Part of Something Amazing
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-indigo-100">
              Join our events, discover new opportunities, and make
              unforgettable memories with GateWayEdu.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 font-bold text-indigo-700 transition hover:-translate-y-1 hover:bg-indigo-50"
            >
              Contact Us
              <LuArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
