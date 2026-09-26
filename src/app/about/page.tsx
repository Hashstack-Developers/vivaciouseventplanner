import Image from "next/image";
import { about, brand } from "../../lib/content";

export const metadata = {
  title: `About | ${brand.name}`,
  description: about.headline,
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fff5f8] to-[var(--cream)] pt-24">
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:px-8">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-[#1a0a10] ring-2 ring-pink-200">
          <Image
            src={about.image}
            alt="About Vivacious"
            fill
            className="object-cover object-center"
            sizes="(max-width:768px) 100vw, 50vw"
            priority
          />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[var(--pink-hot)]">
            About
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold text-[var(--pink-deep)] md:text-5xl">
            {about.headline}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[var(--ink-muted)]">
            {about.body}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-24 md:px-8">
        <h2 className="font-display text-3xl font-bold text-[var(--pink-deep)]">
          The cute crew
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {about.leadership.map((person) => (
            <article key={person.role} className="glass-pink overflow-hidden">
              <div className="relative aspect-[4/3] bg-[#1a0a10]">
                <Image
                  src={person.image}
                  alt={person.name}
                  fill
                  className="object-cover object-center"
                  sizes="(max-width:768px) 100vw, 33vw"
                />
              </div>
              <div className="p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--pink-hot)]">
                  {person.role}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-[var(--pink-deep)]">
                  {person.name}
                </h3>
                <p className="mt-2 text-sm text-[var(--ink-muted)]">{person.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
