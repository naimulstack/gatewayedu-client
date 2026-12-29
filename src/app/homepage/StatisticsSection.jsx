
const statistics = [
  {
    value: "2,500+",
    label: "Active Students",
    icon: "👨‍🎓",
  },
  {
    value: "50+",
    label: "Expert Instructors",
    icon: "👨‍🏫",
  },
  {
    value: "100+",
    label: "Learning Courses",
    icon: "📚",
  },
  {
    value: "95%",
    label: "Student Satisfaction",
    icon: "⭐",
  },
];

export default function StatisticsSection() {
  return (
    <section className="relative overflow-hidden border-y border-slate-200 bg-white py-14 dark:border-slate-800 dark:bg-[#111827]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-5">
          {statistics.map((item) => (
            <div
              key={item.label}
              className="group flex flex-col items-center text-center"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-2xl transition duration-300 group-hover:-translate-y-1 group-hover:bg-indigo-100 dark:bg-indigo-500/10 dark:group-hover:bg-indigo-500/20">
                {item.icon}
              </div>

              <h3 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {item.value}
              </h3>

              <p className="mt-2 text-sm font-medium text-slate-500 dark:text-slate-400">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
