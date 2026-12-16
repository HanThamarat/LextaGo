import Link from "next/link";
import { Suspense } from "react";
import { navHrefs } from "@/data/home";
import { getDictionary, getLocale } from "@/i18n/getDictionary";
import { Button } from "@/components/ui/Button";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { localizedHref } from "@/lib/site";
import { MobileMenu } from "./MobileMenu";

/** Figma: Navbar (4:561) — floating glass pill, slides down on load. */
export async function Navbar() {
  const [t, locale] = await Promise.all([getDictionary().then((d) => d.nav), getLocale()]);
  const links = t.links.map((label, i) => ({ label, href: localizedHref(navHrefs[i], locale) }));
  const themeNames = { system: t.themeSystem, light: t.themeLight, dark: t.themeDark };
  return (
    <header className="fixed inset-x-0 top-4 z-50 px-3 sm:top-6 sm:px-8 lg:px-20 motion-safe:animate-[slide-down_800ms_var(--ease-out-expo)_both]">
      <nav
        aria-label="Main"
        className="relative mx-auto flex h-[72px] max-w-[1280px] items-center justify-between rounded-full border border-ink-700 bg-ink-900/72 py-3.5 pr-3.5 pl-6 backdrop-blur-xl"
      >
        <Link href={`/${locale}`} aria-label={t.home}>
          <Logo />
        </Link>

        <ul className="hidden items-center gap-9 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-label-m text-ink-300 transition-colors hover:text-paper-50">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          {/* desktop: language + theme in the bar; below lg they live in the hamburger menu */}
          <div className="hidden lg:block">
            {/* reads the pathname — runtime data on dynamic routes (blog/[slug]) */}
            <Suspense fallback={<span className="block h-11 w-[84px]" />}>
              <LanguageSwitcher locale={locale} label={t.language} />
            </Suspense>
          </div>
          <div className="hidden lg:block">
            <ThemeToggle label={t.theme} names={themeNames} />
          </div>
          <Button href={localizedHref("#quote", locale)} size="md" className="hidden sm:inline-flex">
            {t.getStarted}
          </Button>

          <MobileMenu label={t.openMenu}>
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-2.5 text-label-m text-ink-300 hover:bg-ink-800 hover:text-paper-50"
              >
                {link.label}
              </a>
            ))}
            <Suspense fallback={<span className="mt-2 block h-11" />}>
              <LanguageSwitcher variant="inline" locale={locale} label={t.language} className="mt-2" />
            </Suspense>
            <ThemeToggle variant="button" label={t.theme} names={themeNames} className="mt-1 justify-between" />
            <Button href={localizedHref("#quote", locale)} size="md" className="mt-1 justify-between">
              {t.getStarted}
            </Button>
          </MobileMenu>
        </div>
      </nav>
    </header>
  );
}
