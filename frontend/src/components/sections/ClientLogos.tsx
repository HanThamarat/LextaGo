import Image from "next/image";
import { getClients, type CmsClient } from "@/lib/clients";
import { getDictionary } from "@/i18n/getDictionary";
import { Marquee } from "@/components/motion/Marquee";

const itemClass = "px-9 transition-[color,filter,opacity] duration-200";

function ClientLogo({ client }: { client: CmsClient }) {
  const content = client.logoUrl ? (
    <Image
      src={client.logoUrl}
      alt={client.name}
      width={160}
      height={40}
      unoptimized
      className={`${itemClass} h-10 w-auto max-w-40 object-contain opacity-60 grayscale hover:opacity-100 hover:brightness-200`}
    />
  ) : (
    <span
      className={`${itemClass} font-display text-2xl font-semibold tracking-[-0.03em] text-ink-400/80 grayscale hover:text-paper-50`}
    >
      {client.name}
    </span>
  );
  return client.link ? (
    <a href={client.link} target="_blank" rel="noopener noreferrer" aria-label={client.name}>
      {content}
    </a>
  ) : (
    content
  );
}

/** Figma: 02 Client logos (4:729) — clients come from the CMS (Admin · Clients). */
export async function ClientLogos() {
  const [t, clients] = await Promise.all([getDictionary().then((d) => d.clients), getClients()]);
  if (clients.length === 0) return null;
  return (
    <section aria-label={t.aria} className="border-y border-ink-700">
      <div className="mx-auto flex max-w-[1440px] items-center gap-10 py-10 lg:px-20">
        <p className="hidden shrink-0 text-mono-tag text-ink-400 md:block">{t.label}</p>
        <Marquee
          items={clients}
          getKey={(c) => c.id}
          repeat={Math.max(1, Math.ceil(6 / clients.length))}
          duration={40}
          className="[mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]"
          renderItem={(client) => <ClientLogo client={client} />}
        />
      </div>
    </section>
  );
}
