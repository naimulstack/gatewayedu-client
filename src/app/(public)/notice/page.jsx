
import Link from "next/link";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  process.env.NEXT_API_URL ||
  "http://localhost:5000";

const fetchNotices = async () => {
  try {
    const res = await fetch(
      `${API_URL}/api/v1/notices`,
      {
        cache: "no-store",
      }
    );

    if (!res.ok) {
      throw new Error("Failed to fetch notices");
    }

    const result = await res.json();

    return Array.isArray(result)
      ? result
      : result.data || [];
  } catch (error) {
    console.error("Notice fetching error:", error);
    return [];
  }
};

const NoticePage = async () => {
  const notices = await fetchNotices();

  return (
    <main className="min-h-screen bg-slate-50 py-16 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-4">

        {/* Header */}
        <div className="mb-12 text-center">
          <span className="mb-3 inline-block rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
            Stay Updated
          </span>

          <h1 className="mb-4 text-4xl font-bold text-slate-900 sm:text-5xl dark:text-white">
            Notice Board
          </h1>

          <p className="mx-auto max-w-2xl text-slate-600 dark:text-slate-400">
            Stay informed about the latest announcements,
            examination schedules, events, and important updates
            from GateWayEdu.
          </p>
        </div>

        {/* Notice Count */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">
            Latest Notices
          </h2>

          <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
            {notices.length} Notices
          </span>
        </div>

        {/* Notice List */}
        {notices.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2">

            {notices
              .filter((notice) => notice.isPublished)
              .sort(
                (a, b) =>
                  new Date(b.publishDate) -
                  new Date(a.publishDate)
              )
              .map((notice) => (
                <article
                  key={notice._id}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
                >
                  {/* Category & Priority */}
                  <div className="mb-4 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                      {notice.category}
                    </span>

                    <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                      {notice.priority}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="mb-3 text-xl font-bold text-slate-900 transition group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                    {notice.title}
                  </h3>

                  {/* Description */}
                  <p className="mb-5 line-clamp-3 leading-7 text-slate-600 dark:text-slate-400">
                    {notice.description}
                  </p>

                  {/* Footer */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                    <span className="text-sm text-slate-500 dark:text-slate-400">
                      {new Date(notice.publishDate).toLocaleDateString(
                        "en-BD",
                        {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        }
                      )}
                    </span>

                    <Link
                      href={`/notice/${notice._id}`}
                      className="inline-flex items-center gap-2 font-semibold text-indigo-600 hover:text-indigo-800 dark:text-indigo-400"
                    >
                      Read Details
                      <span>→</span>
                    </Link>
                  </div>
                </article>
              ))}

          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 py-20 text-center dark:border-slate-700">
            <div className="mb-4 text-5xl">📢</div>

            <h3 className="mb-2 text-xl font-bold text-slate-800 dark:text-white">
              No Notices Available
            </h3>

            <p className="text-slate-500 dark:text-slate-400">
              There are currently no published notices.
              Please check back later.
            </p>
          </div>
        )}

      </div>
    </main>
  );
};

export default NoticePage;
