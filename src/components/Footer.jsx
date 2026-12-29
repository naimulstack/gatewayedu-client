'use client'

import Link from "next/link";
import {
  LuGraduationCap,
  LuArrowRight,
  LuMapPin,
  LuMail,
  LuPhone,
  LuFacebook,
  LuInstagram,
  LuLinkedin,
  LuYoutube,
} from "react-icons/lu";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about-us" },
  { name: "Our Teachers", href: "/teachers" },
  { name: "Facilities", href: "/facilities" },
  { name: "Contact", href: "/contact" },
];

const academicLinks = [
  { name: "All Courses", href: "/courses" },
  { name: "Academics", href: "/academics" },
  { name: "Notice Board", href: "/notice" },
  { name: "Events", href: "/events" },
  { name: "Admission", href: "/admission" },
];

const socials = [
  { icon: LuFacebook, href: "#", label: "Facebook" },
  { icon: LuInstagram, href: "#", label: "Instagram" },
  { icon: LuLinkedin, href: "#", label: "LinkedIn" },
  { icon: LuYoutube, href: "#", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="overflow-hidden border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0B1120]">

      <div className="mx-auto max-w-7xl px-5 pb-12 pt-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1.2fr]">

          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/20">
                <LuGraduationCap size={27} />
              </div>

              <div>
                <h2 className="text-2xl font-extrabold tracking-tight">
                  GateWay<span className="text-indigo-600 dark:text-indigo-400">Edu</span>
                </h2>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Learn. Grow. Succeed.
                </p>
              </div>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-slate-600 dark:text-slate-400">
              Empowering students, connecting educators, and building
              a smarter learning experience for everyone.
            </p>

            <div className="mt-6 flex gap-3">
              {socials.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:-translate-y-1 hover:border-indigo-600 hover:bg-indigo-600 hover:text-white dark:border-slate-700 dark:text-slate-400"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-base font-bold">Quick Links</h3>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-slate-600 transition hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
                  >
                    <LuArrowRight className="text-indigo-500 opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" size={14} />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Academics */}
          <div>
            <h3 className="mb-6 text-base font-bold">Academics</h3>

            <ul className="space-y-4">
              {academicLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-slate-600 transition hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
                  >
                    <LuArrowRight className="text-indigo-500 opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" size={14} />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-base font-bold">Get in Touch</h3>

            <ul className="space-y-5">
              <li className="flex items-start gap-3">
                <LuMapPin className="mt-1 shrink-0 text-indigo-600 dark:text-indigo-400" size={19} />
                <span className="text-sm leading-6 text-slate-600 dark:text-slate-400">
                  Chattogram, Bangladesh
                </span>
              </li>

              <li className="flex items-center gap-3">
                <LuMail className="shrink-0 text-indigo-600 dark:text-indigo-400" size={19} />
                <a
                  href="mailto:support@gatewayedu.com"
                  className="break-all text-sm text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
                >
                  support@gatewayedu.com
                </a>
              </li>

              <li className="flex items-center gap-3">
                <LuPhone className="shrink-0 text-indigo-600 dark:text-indigo-400" size={19} />
                <a
                  href="tel:+8801XXXXXXXXX"
                  className="text-sm text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
                >
                  +880 1XXX-XXXXXX
                </a>
              </li>
            </ul>

            <Link
              href="/contact"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-indigo-50 px-5 py-3 text-sm font-bold text-indigo-600 transition hover:bg-indigo-600 hover:text-white dark:bg-indigo-500/10 dark:text-indigo-400"
            >
              Contact Us
              <LuArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-slate-200 pt-7 text-center dark:border-slate-800 sm:flex-row sm:text-left">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} GateWayEdu. All rights reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-500 dark:text-slate-400">
            <Link href="/privacy-policy" className="transition hover:text-indigo-600">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition hover:text-indigo-600">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
