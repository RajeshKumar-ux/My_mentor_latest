import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { FOOTER_COLUMNS } from "@/data/footer";
import { LinkedinIcon, InstagramIcon, YoutubeIcon, GithubIcon } from "@/components/ui/social-icons";

const SOCIALS = [
  { icon: LinkedinIcon, label: "LinkedIn", href: "#" },
  { icon: InstagramIcon, label: "Instagram", href: "#" },
  { icon: YoutubeIcon, label: "YouTube", href: "#" },
  { icon: GithubIcon, label: "GitHub", href: "#" },
];

const CONTACT_ICONS: Record<string, typeof Mail> = {
  Email: Mail,
  Phone: Phone,
  Address: MapPin,
};

export function Footer() {
  return (
    <footer className="bg-footer pt-20" role="contentinfo">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <Logo dark />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              India&apos;s first Career Operating System — guiding you from confusion to career
              success.
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-slate-300 transition-colors hover:bg-primary-blue hover:text-white"
                >
                  <s.icon className="h-4.5 w-4.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                {col.title}
              </h3>
              <ul className="mt-5 flex flex-col gap-3">
                {col.links.map((link) => {
                  const Icon = col.title === "Support" ? CONTACT_ICONS[link] : undefined;
                  return (
                    <li key={link}>
                      <Link
                        href="#"
                        className="flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white"
                      >
                        {Icon && <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
                        {link === "Email"
                          ? "hello@mymentor.in"
                          : link === "Phone"
                            ? "+91 90000 00000"
                            : link === "Address"
                              ? "Chennai, Tamil Nadu"
                              : link}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 py-8 text-sm text-slate-500 sm:flex-row">
          <p>© 2026 MyMentor</p>
          <p className="font-medium text-slate-400">Building Careers. Not Just Qualifications.</p>
        </div>
      </div>
    </footer>
  );
}
