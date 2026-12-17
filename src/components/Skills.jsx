import {
  Palette,
  Sparkles,
  Users,
  TrendingUp,
  GraduationCap,
  Check,
} from "lucide-react";

import { productDesign, skillExtras, skillsSection } from "@/data/content.js";

import Reveal from "./Reveal.jsx";

function CardHeading({ icon: Icon, title, subtitle }) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest/10 text-forest transition-colors group-hover:bg-forest group-hover:text-paper">
        <Icon size={21} strokeWidth={1.8} />
      </div>

      <div>
        <h3 className="text-sm font-semibold text-ink">{title}</h3>
        {subtitle && <p className="mt-1 text-xs text-ink-muted">{subtitle}</p>}
      </div>
    </div>
  );
}

function BulletList({ items }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-2.5 text-[13px] leading-relaxed text-ink-soft"
        >
          <Check
            size={14}
            strokeWidth={2.2}
            className="mt-[3px] shrink-0 text-forest"
            aria-hidden="true"
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

function ChipList({ items }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-lg border border-dashed border-forest/40 bg-forest/5 px-3 py-2 text-xs font-medium text-forest"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function SubHeading({ icon: Icon, children }) {
  return (
    <div className="mb-3 flex items-center gap-2">
      <Icon size={16} className="text-forest" aria-hidden="true" />
      <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
        {children}
      </p>
    </div>
  );
}

const CARD =
  "group rounded-2xl border border-line bg-paper p-6 transition-all duration-300 hover:-translate-y-1 hover:border-forest/30 hover:shadow-lg hover:shadow-ink/5";

export default function Skills() {
  const { improving = [], learning = [], softSkills = [] } = skillExtras;

  return (
    <section id="skills" className="bg-paper-sage py-20 md:py-28">
      <div className="container-page">
        {/* Section heading */}
        <Reveal>
          <div className="max-w-2xl">
            <p className="eyebrow mb-3">{skillsSection.eyebrow}</p>

            <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {skillsSection.heading}
            </h2>

            <p className="mt-4 text-sm leading-7 text-ink-soft">
              {skillsSection.description}
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={100}>
          <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {/* Product design */}
            <article className={CARD}>
              <CardHeading
                icon={Palette}
                title={productDesign.title}
                subtitle={productDesign.subtitle}
              />

              <BulletList items={productDesign.points} />
            </article>

            {/* Growth: improving and learning */}
            <article className={CARD}>
              <CardHeading
                icon={Sparkles}
                title="Always growing"
                subtitle="What I'm working to get better at"
              />

              <div className="space-y-6">
                {improving.length > 0 && (
                  <div>
                    <SubHeading icon={TrendingUp}>Currently improving</SubHeading>
                    <BulletList items={improving} />
                  </div>
                )}

                {learning.length > 0 && (
                  <div className="border-t border-line pt-6">
                    <SubHeading icon={GraduationCap}>Currently learning</SubHeading>
                    <ChipList items={learning} />
                  </div>
                )}
              </div>
            </article>

            {/* Soft skills */}
            <article className={CARD}>
              <CardHeading
                icon={Users}
                title="Soft skills"
                subtitle="How I work with others"
              />

              <BulletList items={softSkills} />
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}