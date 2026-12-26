
'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function NoticeMarquee() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotices = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/v1/notices`
        );

        if (!res.ok) {
          throw new Error('Failed to fetch notices');
        }

        const result = await res.json();

        const noticeData = Array.isArray(result)
          ? result
          : result.data || [];

        setNotices(
          noticeData
            .filter((notice) => notice.isPublished)
            .sort(
              (a, b) =>
                new Date(b.publishDate) - new Date(a.publishDate)
            )
        );
      } catch (error) {
        console.error('Notice fetching error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchNotices();
  }, []);

  if (loading || !notices.length) {
    return null;
  }

  return (
    <div className="flex overflow-hidden bg-indigo-600 text-white">

      {/* Latest News Button */}
      <div className="z-10 shrink-0">
        <Link
          href="/notice"
          className="inline-flex h-full items-center bg-indigo-700 px-5 py-3 font-bold transition hover:bg-indigo-800"
        >
          LATEST NEWS
        </Link>
      </div>

      {/* Marquee */}
      <div className="flex min-w-0 flex-1 overflow-hidden">
        <div className="marquee-track flex w-max shrink-0 items-center whitespace-nowrap">

          {[...notices, ...notices].map((notice, index) => (
            <Link
              key={`${notice._id}-${index}`}
              href={`/notice/${notice._id}`}
              className="mx-6 inline-flex items-center gap-2 py-3 text-sm font-medium transition hover:text-yellow-300"
            >
              <span>📢</span>
              <span>{notice.title}</span>
              <span className="text-indigo-300">•</span>
            </Link>
          ))}

        </div>
      </div>

      <style jsx>{`
        .marquee-track {
          animation: marquee 35s linear infinite;
        }

        .marquee-track:hover {
          animation-play-state: paused;
        }

        @keyframes marquee {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .marquee-track {
            animation: none;
          }
        }
      `}</style>

    </div>
  );
}
