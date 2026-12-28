
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  LuArrowLeft,
  LuArrowRight,
  LuCalendarDays,
  LuClock,
  LuMapPin,
  LuUsers,
  LuTicket,
  LuCircleCheck,
  LuCircle,
  LuLoaderCircle,
  LuMail,
  LuPhone,
  LuUser,
  LuSparkles,
  LuCalendarCheck,
  LuExternalLink,
} from "react-icons/lu";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const categoryColors = {
  ACADEMIC: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
  CULTURAL: "bg-pink-500/10 text-pink-600 dark:text-pink-400",
  SPORTS: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
  WORKSHOP: "bg-teal-500/10 text-teal-600 dark:text-teal-400",
  SEMINAR: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
  COMPETITION: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  OTHER: "bg-slate-500/10 text-slate-600 dark:text-slate-400",
};

const statusColors = {
  UPCOMING: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  ONGOING: "bg-green-500/10 text-green-600 dark:text-green-400",
  COMPLETED: "bg-slate-500/10 text-slate-600 dark:text-slate-400",
  CANCELLED: "bg-red-500/10 text-red-600 dark:text-red-400",
};

const formatDate = (date) => {
  if (!date) return "Date not available";

  return new Date(date).toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const formatDateRange = (start, end) => {
  if (!start) return "Date not available";

  if (
    !end ||
    new Date(start).toDateString() === new Date(end).toDateString()
  ) {
    return formatDate(start);
  }

  return `${formatDate(start)} - ${formatDate(end)}`;
};

export default function EventDetailsPage() {
  const { id } = useParams();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;

    const controller = new AbortController();

    const fetchEvent = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_URL}/api/v1/events/${id}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          if (response.status === 404) {
            throw new Error("Event not found.");
          }

          throw new Error("Failed to load event details.");
        }

        const result = await response.json();
        const eventData = result?.data ?? result;

        if (!eventData || !eventData._id) {
          throw new Error("Event not found.");
        }

        setEvent(eventData);
      } catch (err) {
        if (err.name === "AbortError") return;

        setError(err.message || "Something went wrong.");
        setEvent(null);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchEvent();

    return () => controller.abort();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120] flex items-center justify-center">
        <div className="text-center">
          <LuLoaderCircle className="w-10 h-10 text-indigo-600 animate-spin mx-auto mb-4" />
          <p className="text-slate-600 dark:text-slate-400">
            Loading event details...
          </p>
        </div>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120] flex items-center justify-center px-5">
        <div className="max-w-md text-center">
          <LuCalendarDays className="w-16 h-16 text-slate-400 mx-auto mb-5" />

          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Event Not Found
          </h1>

          <p className="mt-3 text-slate-500 dark:text-slate-400">
            {error || "The event you're looking for doesn't exist."}
          </p>

          <Link
            href="/events"
            className="inline-flex items-center gap-2 mt-7 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition"
          >
            <LuArrowLeft />
            Back to Events
          </Link>
        </div>
      </div>
    );
  }

  const location = event.location || {};
  const speakers = Array.isArray(event.guestSpeakers)
    ? event.guestSpeakers
    : [];
  const highlights = Array.isArray(event.highlights)
    ? event.highlights
    : [];
  const requirements = Array.isArray(event.requirements)
    ? event.requirements
    : [];
  const gallery = Array.isArray(event.gallery) ? event.gallery : [];

  const registered = event.registeredParticipants || 0;
  const maxParticipants = event.maxParticipants;

  const registrationClosed =
    event.registrationDeadline &&
    new Date(event.registrationDeadline).getTime() < Date.now();

  const isFull =
    maxParticipants && registered >= maxParticipants;

  const registrationDisabled =
    event.status === "CANCELLED" ||
    event.status === "COMPLETED" ||
    registrationClosed ||
    isFull;

  const participantPercentage = maxParticipants
    ? Math.min((registered / maxParticipants) * 100, 100)
    : 0;

  return (
    <main className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120] text-slate-900 dark:text-white pb-20">

      {/* Breadcrumb */}
      <section className="max-w-7xl mx-auto px-5 pt-8">
        <Link
          href="/events"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
        >
          <LuArrowLeft />
          Back to Events
        </Link>
      </section>

      {/* Hero Image */}
      <section className="max-w-7xl mx-auto px-5 mt-6">
        <div className="relative h-[280px] sm:h-[400px] lg:h-[520px] rounded-3xl overflow-hidden bg-slate-200 dark:bg-slate-800">

          {event.thumbnail ? (
            <Image
              src={event.thumbnail}
              alt={event.title || "Event"}
              fill
              priority
              unoptimized
              className="object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-violet-700" />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
            <div className="flex flex-wrap gap-2 mb-4">
              <span
                className={`px-4 py-1.5 rounded-full text-xs font-bold ${
                  categoryColors[event.category] ||
                  "bg-white/20 text-white"
                }`}
              >
                {event.category}
              </span>

              <span
                className={`px-4 py-1.5 rounded-full text-xs font-bold ${
                  statusColors[event.status] ||
                  "bg-white/20 text-white"
                }`}
              >
                {event.status}
              </span>

              {event.isFeatured && (
                <span className="px-4 py-1.5 rounded-full bg-amber-400 text-slate-950 text-xs font-bold flex items-center gap-1">
                  <LuSparkles />
                  Featured Event
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white max-w-4xl leading-tight">
              {event.title}
            </h1>

            {event.shortDescription && (
              <p className="text-white/80 mt-4 max-w-2xl text-sm sm:text-base">
                {event.shortDescription}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-5 mt-10">
        <div className="grid lg:grid-cols-3 gap-8">

          {/* Left Content */}
          <div className="lg:col-span-2 space-y-8">

            {/* Event Information */}
            <div className="grid sm:grid-cols-2 gap-4">
              <InfoCard
                icon={<LuCalendarDays />}
                label="Event Date"
                value={formatDateRange(event.startDate, event.endDate)}
              />

              <InfoCard
                icon={<LuClock />}
                label="Event Time"
                value={`${event.startTime || "N/A"} - ${event.endTime || "N/A"}`}
              />

              <InfoCard
                icon={<LuMapPin />}
                label="Venue"
                value={location.venue || "Not specified"}
              />

              <InfoCard
                icon={<LuUsers />}
                label="Participants"
                value={
                  maxParticipants
                    ? `${registered} / ${maxParticipants}`
                    : `${registered} registered`
                }
              />
            </div>

            {/* About */}
            <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8">
              <SectionTitle>About This Event</SectionTitle>

              <p className="text-slate-600 dark:text-slate-300 leading-8 whitespace-pre-line">
                {event.description || "No description available."}
              </p>
            </div>

            {/* Highlights */}
            {highlights.length > 0 && (
              <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8">
                <SectionTitle>Event Highlights</SectionTitle>

                <div className="grid sm:grid-cols-2 gap-4">
                  {highlights.map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <LuCircleCheck className="text-teal-500 w-5 h-5 mt-0.5 shrink-0" />
                      <span className="text-slate-600 dark:text-slate-300 text-sm">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Requirements */}
            {requirements.length > 0 && (
              <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8">
                <SectionTitle>Requirements</SectionTitle>

                <div className="space-y-3">
                  {requirements.map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <LuCircleCheck className="text-indigo-500 w-5 h-5 mt-0.5 shrink-0" />
                      <span className="text-slate-600 dark:text-slate-300 text-sm">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Guest Speakers */}
            {speakers.length > 0 && (
              <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8">
                <SectionTitle>Guest Speakers</SectionTitle>

                <div className="grid sm:grid-cols-2 gap-5">
                  {speakers.map((speaker, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60"
                    >
                      <div className="relative w-16 h-16 rounded-full overflow-hidden bg-slate-200 dark:bg-slate-700 shrink-0">
                        {speaker.image ? (
                          <Image
                            src={speaker.image}
                            alt={speaker.name || "Guest speaker"}
                            fill
                            unoptimized
                            className="object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <LuUser className="w-7 h-7 text-slate-400" />
                          </div>
                        )}
                      </div>

                      <div>
                        <h3 className="font-bold text-slate-900 dark:text-white">
                          {speaker.name}
                        </h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                          {speaker.designation}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Gallery */}
            {gallery.length > 0 && (
              <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8">
                <SectionTitle>Event Gallery</SectionTitle>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {gallery.map((image, index) => (
                    <div
                      key={index}
                      className="relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-200 dark:bg-slate-800"
                    >
                      <Image
                        src={image}
                        alt={`${event.title} gallery ${index + 1}`}
                        fill
                        unoptimized
                        className="object-cover hover:scale-105 transition duration-500"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar */}
          <aside className="space-y-6">

            {/* Registration Card */}
            <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 lg:sticky lg:top-24">
              <h2 className="text-xl font-bold mb-5">
                Event Registration
              </h2>

              {event.isRegistrationRequired ? (
                <>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-slate-500 dark:text-slate-400">
                      Registered Participants
                    </span>

                    <span className="font-bold">
                      {registered}
                      {maxParticipants ? ` / ${maxParticipants}` : ""}
                    </span>
                  </div>

                  {maxParticipants && (
                    <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden mb-5">
                      <div
                        className="h-full bg-indigo-600 rounded-full"
                        style={{
                          width: `${participantPercentage}%`,
                        }}
                      />
                    </div>
                  )}

                  {event.registrationDeadline && (
                    <div className="flex items-start gap-3 mb-5">
                      <LuCalendarCheck className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />

                      <div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Registration Deadline
                        </p>

                        <p className="font-semibold text-sm mt-1">
                          {formatDate(event.registrationDeadline)}
                        </p>
                      </div>
                    </div>
                  )}

                  {registrationDisabled ? (
                    <div className="p-4 rounded-xl bg-red-500/10 text-red-600 dark:text-red-400 text-sm flex items-center gap-2">
                      <LuCircle className="w-5 h-5 shrink-0" />

                      {event.status === "CANCELLED"
                        ? "This event has been cancelled."
                        : event.status === "COMPLETED"
                        ? "This event has already ended."
                        : isFull
                        ? "Registration is full."
                        : "Registration deadline has passed."}
                    </div>
                  ) : event.registrationLink ? (
                    <a
                      href={event.registrationLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold transition"
                    >
                      <LuTicket />
                      Register Now
                      <LuExternalLink className="w-4 h-4" />
                    </a>
                  ) : (
                    <div className="p-4 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 text-sm">
                      Registration link is not available yet.
                    </div>
                  )}
                </>
              ) : (
                <div className="p-4 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400 text-sm flex items-center gap-2">
                  <LuCircleCheck className="w-5 h-5 shrink-0" />
                  Registration is not required for this event.
                </div>
              )}

              <div className="border-t border-slate-200 dark:border-slate-800 my-6" />

              <h3 className="font-bold mb-4">Organized By</h3>

              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-600 flex items-center justify-center shrink-0">
                  <LuUser className="w-5 h-5" />
                </div>

                <div>
                  <p className="font-semibold">
                    {event.organizer || "GateWayEdu"}
                  </p>

                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Event Organizer
                  </p>
                </div>
              </div>

              {event.organizerEmail && (
                <a
                  href={`mailto:${event.organizerEmail}`}
                  className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400 hover:text-indigo-600 mb-3"
                >
                  <LuMail className="w-4 h-4 shrink-0" />
                  <span className="break-all">
                    {event.organizerEmail}
                  </span>
                </a>
              )}

              {event.organizerPhone && (
                <a
                  href={`tel:${event.organizerPhone}`}
                  className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400 hover:text-indigo-600"
                >
                  <LuPhone className="w-4 h-4 shrink-0" />
                  {event.organizerPhone}
                </a>
              )}
            </div>

            {/* Location Card */}
            <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <LuMapPin className="text-indigo-500" />
                Event Location
              </h3>

              <p className="font-semibold">
                {location.venue || "Venue not specified"}
              </p>

              {location.address && (
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                  {location.address}
                </p>
              )}

              {location.city && (
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  {location.city}
                </p>
              )}
            </div>
          </aside>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-7xl mx-auto px-5 mt-12">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 to-violet-600 p-8 sm:p-12">
          <div className="absolute -right-16 -top-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Explore More Events
              </h2>

              <p className="text-indigo-100 mt-2">
                Discover more opportunities and upcoming activities.
              </p>
            </div>

            <Link
              href="/events"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white text-indigo-700 font-bold hover:bg-indigo-50 transition"
            >
              Browse Events
              <LuArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function InfoCard({ icon, label, value }) {
  return (
    <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex items-start gap-4">
      <div className="w-11 h-11 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-xl shrink-0">
        {icon}
      </div>

      <div className="min-w-0">
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">
          {label}
        </p>

        <p className="font-semibold text-sm text-slate-900 dark:text-white break-words">
          {value}
        </p>
      </div>
    </div>
  );
}

function SectionTitle({ children }) {
  return (
    <h2 className="text-xl sm:text-2xl font-bold mb-6 flex items-center gap-2">
      <span className="w-1.5 h-7 rounded-full bg-indigo-600" />
      {children}
    </h2>
  );
}
