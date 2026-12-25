import Link from "next/link";
import BigWordmark from "@/components/BigWordmark";
import Clock from "@/components/Clock";
import Logo from "@/components/Logo";
import { footer, navLinks, site } from "@/data/content";

export default function Footer() {
  return (
    <footer className="mt-24 rounded-t-3xl border-t border-border bg-foreground/[0.03] pt-16">
      <div className="grid grid-cols-2 gap-10 px-6 sm:px-10 lg:grid-cols-4 lg:px-16 xl:px-24">
        <div className="col-span-2 flex flex-col gap-4 lg:col-span-1">
          <Logo className="h-8 w-auto" />
          <p className="max-w-xs text-sm text-muted">{footer.tagline}</p>
        </div>

        <div>
          <span className="font-mono text-xs text-muted">
            Explore
          </span>
          <ul className="mt-3 flex flex-col">
            <li>
              <Link
                href="/"
                className="block w-fit py-1.5 text-sm transition-colors hover:text-accent max-sm:py-2.5"
              >
                Home
              </Link>
            </li>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block w-fit py-1.5 text-sm transition-colors hover:text-accent max-sm:py-2.5"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <span className="font-mono text-xs text-muted">
            Follow me
          </span>
          <ul className="mt-3 flex flex-col">
            {site.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-fit py-1.5 text-sm transition-colors hover:text-accent max-sm:py-2.5"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 grid grid-cols-subgrid gap-6 lg:col-span-1 lg:flex lg:flex-col">
          {footer.ctas.map((cta) => (
            <a
              key={cta.label}
              href={cta.href}
              target={cta.href.startsWith("tel:") ? undefined : "_blank"}
              rel={cta.href.startsWith("tel:") ? undefined : "noopener noreferrer"}
              className="group"
            >
              <span className="flex items-center gap-2 text-lg font-medium transition-colors group-hover:text-accent">
                {cta.label}
              </span>
              <span className="text-sm text-muted">{cta.sub}</span>
            </a>
          ))}
        </div>
      </div>

      <div className="mt-16 px-6 sm:px-10 lg:px-16 xl:px-24">
        <BigWordmark text={site.name} />
      </div>

      <div className="flex flex-col items-start justify-between gap-4 border-t border-border px-6 py-6 font-mono text-xs text-muted sm:flex-row sm:items-center sm:px-10 lg:px-16 xl:px-24">
        <div className="flex items-center gap-4">
          <span>
            {site.name} © {new Date().getFullYear()}
          </span>
          <Link href="/privacy" className="-my-3 py-3 transition-colors hover:text-accent">
            Privacy policy
          </Link>
        </div>
        <Clock />
      </div>
    </footer>
  );
}
