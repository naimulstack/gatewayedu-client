
import Link from "next/link";
import {
  LuArrowRight,
  LuMail,
  LuPhone,
  LuMapPin,
  LuClock,
  LuSend,
  LuMessageCircle,
  LuGlobe,
  LuFacebook,
  LuInstagram,
  LuLinkedin,
} from "react-icons/lu";

const contactInfo = [
  {
    icon: LuMapPin,
    title: "Our Location",
    value: "Chattogram, Bangladesh",
    description: "Visit our educational campus.",
  },
  {
    icon: LuMail,
    title: "Email Address",
    value: "support@gatewayedu.com",
    description: "Send us your questions anytime.",
    href: "mailto:support@gatewayedu.com",
  },
  {
    icon: LuPhone,
    title: "Phone Number",
    value: "+880 1XXX-XXXXXX",
    description: "Available during office hours.",
    href: "tel:+8801XXXXXXXXX",
  },
  {
    icon: LuClock,
    title: "Office Hours",
    value: "Saturday – Thursday",
    description: "9:00 AM – 5:00 PM",
  },
];

const socialLinks = [
  { icon: LuFacebook, href: "#", label: "Facebook" },
  { icon: LuInstagram, href: "#", label: "Instagram" },
  { icon: LuLinkedin, href: "#", label: "LinkedIn" },
];

export default function ContactPage() {
  return (
    <main className="overflow-hidden bg-[#F8FAFC] text-[#0F172A] dark:bg-[#0B1120] dark:text-[#F8FAFC]">

      {/* Hero */}
      <section className="relative px-5 pb-20 pt-28 sm:px-8 lg:pt-36">
        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-indigo-500/10 blur-[100px]" />
        <div className="absolute -right-32 top-20 h-80 w-80 rounded-full bg-teal-500/10 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-600 dark:border-indigo-400/20 dark:bg-indigo-400/10 dark:text-indigo-300">
            <LuMessageCircle size={16} />
            We'd love to hear from you
          </span>

          <h1 className="mx-auto mt-7 max-w-4xl text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-7xl">
            Let's Start a{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-indigo-500 to-teal-500 bg-clip-text text-transparent">
              Conversation
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-400 sm:text-lg">
            Have questions about our courses, admissions, or platform?
            Our team is here to help you find the answers you need.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="#contact-form"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:-translate-y-1 hover:bg-indigo-700"
            >
              Send a Message
              <LuArrowRight size={18} />
            </a>

            <a
              href="mailto:support@gatewayedu.com"
              className="rounded-xl border border-slate-300 px-7 py-3.5 font-semibold transition hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-700 dark:hover:text-indigo-400"
            >
              Email Us
            </a>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="px-5 pb-20 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {contactInfo.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                style={{ animationDelay: `${index * 100}ms` }}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-500/5 dark:border-slate-800 dark:bg-[#111827] dark:hover:border-indigo-500/50"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white dark:bg-indigo-500/10 dark:text-indigo-400">
                  <Icon size={23} />
                </div>

                <h3 className="mt-5 text-lg font-bold">{item.title}</h3>

                {item.href ? (
                  <a
                    href={item.href}
                    className="mt-2 block break-words font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="mt-2 font-semibold">{item.value}</p>
                )}

                <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact-form" className="px-5 pb-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

          {/* Left Content */}
          <div className="flex flex-col justify-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
              Get in touch
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
              We're just a message away.
            </h2>

            <p className="mt-5 leading-8 text-slate-600 dark:text-slate-400">
              Whether you're a student looking for the right course,
              an instructor interested in teaching, or a parent
              wanting to know more, we'd be happy to assist.
            </p>

            <div className="mt-9 rounded-2xl border border-indigo-100 bg-indigo-50 p-6 dark:border-indigo-400/20 dark:bg-indigo-500/10">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white">
                  <LuGlobe size={22} />
                </div>
                <div>
                  <h3 className="font-bold">Connect with us</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Follow our social channels.
                  </p>
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      aria-label={social.label}
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-200 bg-white text-indigo-600 transition hover:-translate-y-1 hover:bg-indigo-600 hover:text-white dark:border-slate-700 dark:bg-[#111827] dark:text-indigo-400"
                    >
                      <Icon size={19} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/40 dark:border-slate-800 dark:bg-[#111827] dark:shadow-black/10 sm:p-9">
            <h3 className="text-2xl font-bold">Send us a message</h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Fill out the form and we'll get back to you.
            </p>

            <form className="mt-8 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-semibold">
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter your name"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-semibold">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="mb-2 block text-sm font-semibold">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="What is your message about?"
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-semibold">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Write your message here..."
                  required
                  className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-4 font-bold text-white shadow-lg shadow-indigo-600/20 transition hover:-translate-y-1 hover:bg-indigo-700"
              >
                Send Message
                <LuSend size={18} />
              </button>

              <p className="text-center text-xs text-slate-400">
                Your information will be kept private.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-5 pb-24 sm:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-700 via-indigo-600 to-teal-600 px-6 py-14 text-center text-white sm:px-12">
          <div className="absolute -right-20 -top-32 h-72 w-72 rounded-full border-[40px] border-white/10" />
          <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full border-[40px] border-white/10" />

          <div className="relative">
            <h2 className="text-3xl font-extrabold sm:text-4xl">
              Ready to start learning?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-indigo-100">
              Explore our courses and take the next step in your educational journey.
            </p>

            <Link
              href="/courses"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 font-bold text-indigo-700 transition hover:-translate-y-1 hover:bg-indigo-50"
            >
              Explore Courses
              <LuArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
