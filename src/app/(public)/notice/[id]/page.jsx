import Link from "next/link";
import { notFound } from "next/navigation";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  process.env.NEXT_API_URL ||
  "http://localhost:5000";

const fetchNotice = async (id) => {
  try {
    const res = await fetch(
      `${API_URL}/api/v1/notices/${id}`,
      {
        cache: "no-store",
      }
    );

    if (res.status === 404) {
      return null;
    }

    if (!res.ok) {
      throw new Error("Failed to fetch notice");
    }

    const result = await res.json();

    return result.data;
  } catch (error) {
    console.error("Notice details error:", error);
    return null;
  }
};

const NoticeDetailsPage = async ({ params }) => {
  const { id } = await params;

  const notice = await fetchNotice(id);

  if (!notice || !notice.isPublished) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-50 py-12 dark:bg-slate-950">
      <div className="mx-auto max-w-4xl px-4">

        {/* Back Button */}
        <Link
          href="/notice"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-700"
        >
          ← Back to Notices
        </Link>

        {/* Notice Details */}
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 dark:border-slate-800 dark:bg-slate-900">

          {/* Category & Priority */}
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
              {notice.category}
            </span>

            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-950 dark:text-amber-300">
              {notice.priority} PRIORITY
            </span>
          </div>

          {/* Title */}
          <h1 className="mb-5 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl dark:text-white">
            {notice.title}
          </h1>

          {/* Publish Date */}
          <div className="mb-8 border-b border-slate-200 pb-6 text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
            Published:{" "}
            {new Date(notice.publishDate).toLocaleDateString("en-BD", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </div>

          {/* Description */}
          <div className="whitespace-pre-line text-base leading-8 text-slate-700 dark:text-slate-300">
            {notice.description}
          </div>

          {/* Expiry Date */}
          {notice.expiryDate && (
            <div className="mt-10 rounded-xl bg-slate-100 p-4 text-sm text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              <strong>Notice Expiry Date:</strong>{" "}
              {new Date(notice.expiryDate).toLocaleDateString("en-BD", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </div>
          )}

        </article>
      </div>
    </main>
  );
};

export default NoticeDetailsPage;