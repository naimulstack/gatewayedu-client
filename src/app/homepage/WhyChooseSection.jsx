
import {
  LuGraduationCap,
  LuUsers,
  LuBookOpen,
  LuAward,
  LuArrowUpRight,
} from "react-icons/lu";

const features = [
  {
    icon: LuGraduationCap,
    number: "01",
    title: "Quality Education",
    description:
      "Access structured learning programs designed to build strong academic foundations and practical knowledge.",
    color: "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400",
  },
  {
    icon: LuUsers,
    number: "02",
    title: "Expert Instructors",
    description:
      "Learn from dedicated instructors who guide students throughout their academic journey.",
    color: "bg-teal-50 text-teal-600 dark:bg-teal-500/10 dark:text-teal-400",
  },
  {
    icon: LuBookOpen,
    number: "03",
    title: "Flexible Learning",
    description:
      "Explore learning materials, courses and academic resources in one convenient platform.",
    color: "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
  },
  {
    icon: LuAward,
    number: "04",
    title: "Student Success",
    description:
      "Track your progress, complete assessments and celebrate your academic achievements.",
    color: "bg-purple-50 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="relative overflow-hidden bg-[#F8FAFC] py-20 dark:bg-[#0B1120] lg:py-28">
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-indigo-500/5 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-teal-500/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-xs font-bold uppercase tracking-widest text-indigo-600 dark:border-indigo-400/20 dark:bg-indigo-500/10 dark:text-indigo-400">
            Why GateWayEdu
          </span>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-white">
            Everything You Need to
            <span className="block text-indigo-600 dark:text-indigo-400">
              Grow and Succeed
            </span>
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-600 dark:text-slate-400">
            We bring quality education, expert guidance and modern learning
            resources together to make your educational journey meaningful.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.number}
                className="group relative rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-500/5 dark:border-slate-800 dark:bg-[#111827] dark:hover:border-indigo-500/50"
              >
                <div className="mb-8 flex items-center justify-between">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${feature.color}`}
                  >
                    <Icon size={27} strokeWidth={1.8} />
                  </div>

                  <span className="text-sm font-bold tracking-widest text-slate-300 dark:text-slate-700">
                    {feature.number}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
                  {feature.description}
                </p>

                <div className="mt-6 flex items-center gap-2 text-sm font-bold text-indigo-600 transition-all group-hover:gap-3 dark:text-indigo-400">
                  Learn More
                  <LuArrowUpRight size={17} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
