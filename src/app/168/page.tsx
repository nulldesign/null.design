import type { Metadata } from "next";
import { Archivo, Fragment_Mono } from "next/font/google";
import { Section } from "@/components/site";
import { HourGrid } from "./hour-grid";
import look from "./look.module.css";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"], display: "swap" });
const fragmentMono = Fragment_Mono({
  variable: "--font-fragment-mono",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const description =
  "Small self-hosted tools for staying fit and keeping a week in order, by Null Design. Draft.";

export const metadata: Metadata = {
  title: "null 168",
  description,
  alternates: { canonical: "/168" },
  openGraph: { title: "null 168", description, url: "/168" },
  robots: { index: false, follow: false },
};

const WRAP = "mx-auto w-full max-w-[88rem] px-[var(--gutter)]";

const FACTS = [
  ["Made by", "Null Design"],
  ["Runs on", "your own machine"],
  ["Status", "in use in the studio, not released"],
];

const LIMITS = [
  ["Diagnose you.", "It plans training. Pain and symptoms are for a doctor."],
  ["Fill every hour.", "Open hours are counted, never scheduled for you."],
  ["Act alone.", "Anything that changes your plan or your accounts waits for a yes."],
];

const RULES = [
  "Colour names the season.",
  "Thick is earned. Thin is still to come.",
  "The post is the win line.",
  "Red marks a decision, and nothing else.",
];

function Part({
  id,
  name,
  children,
  sample,
}: {
  id: string;
  name: string;
  children: React.ReactNode;
  sample: React.ReactNode;
}) {
  return (
    <article
      id={id}
      className="grid gap-6 border-t border-rule py-10 first:border-t-0 first:pt-0 last:pb-0 lg:grid-cols-2 lg:gap-12"
    >
      <div>
        <h3 className="text-[1.75rem] leading-[1.1]">{name}</h3>
        <p className="mt-3 max-w-[32rem] text-[1.0625rem] text-ink-2">{children}</p>
      </div>
      <div className="min-w-0">{sample}</div>
    </article>
  );
}

/** A score, or anything with a line to reach. Both numbers are percentages. */
function Bar({ fill, post, label }: { fill: number; post: number; label: string }) {
  return (
    <>
      <div className={look.bar}>
        <span className={look.fill} style={{ width: `${fill}%` }} />
        <span className={look.post} style={{ left: `${post}%` }} />
      </div>
      <p className={look.label}>
        <span style={{ left: `${post}%` }}>{label}</span>
      </p>
    </>
  );
}

function Rows({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="text-[0.9375rem]">
      {rows.map(([name, value]) => (
        <div key={name} className="flex justify-between gap-4 border-t border-rule py-2 first:border-t-0">
          <dt>{name}</dt>
          <dd className="mono shrink-0 text-sm">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Goal({ name, done, of }: { name: string; done: number; of: number }) {
  return (
    <div className="border-t border-rule py-3">
      <p className="flex justify-between gap-4 text-[0.9375rem]">
        {name}
        <span className="mono text-sm">
          {done} of {of}
        </span>
      </p>
      <div className={`${look.pips} mt-2`} aria-hidden>
        {Array.from({ length: of }, (_, i) => (
          <i key={i} data-on={i < done ? "" : undefined} />
        ))}
      </div>
    </div>
  );
}

const Sample = () => <p className="text-sm text-ink-2">Sample</p>;
const NotNull = () => <span className={look.notNull}>NOT NULL</span>;

export default function Null168() {
  return (
    <main
      id="main"
      tabIndex={-1}
      className={`${look.look} ${archivo.variable} ${fragmentMono.variable} outline-none`}
    >
      <section className={look.surface}>
        <div className={`${WRAP} pb-10 pt-6 md:pb-14`}>
          <fieldset>
            <legend className="float-left mr-6 flex min-h-11 items-center text-sm text-ink-2">Season</legend>
            <div className={look.seasons}>
              {["Spring", "Summer", "Fall"].map((name, i) => (
                <label key={name}>
                  <input type="radio" name="season" value={name.toLowerCase()} defaultChecked={i === 0} />
                  {name}
                </label>
              ))}
            </div>
          </fieldset>
          <h1 className={`${look.name} mt-12 md:mt-16`}>null 168</h1>
          <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="text-balance text-[clamp(1.5rem,3.2vw,2.25rem)] font-bold leading-[1.15] tracking-[-0.03em]">
                Everyone gets 168 hours. Run yours.
              </p>
              <p className="mt-3 max-w-[36rem] text-lg leading-snug">
                Small tools for staying fit and keeping a life in order. Train to a plan, keep score of
                the week, learn from research you can check, and have one desk that ties it together.
              </p>
            </div>
            <dl className="self-end text-[0.9375rem] md:col-span-5">
              {FACTS.map(([k, v]) => (
                <div key={k} className="grid grid-cols-3 border-t border-rule py-2">
                  <dt className="text-ink-2">{k}</dt>
                  <dd className="col-span-2">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <div className={WRAP}>
        <section aria-labelledby="hours" className="pb-14 pt-8 md:pb-20">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h2 id="hours" className="text-[1.375rem] leading-tight">
              A sample week, every hour of it
            </h2>
            <p className="text-sm text-ink-2">Select an hour to change it</p>
          </div>
          <HourGrid />
        </section>

        <Section
          number="01"
          title="Some hours are not null"
          aside={
            <p>
              In a database, a NOT NULL field can&apos;t be left empty. Sleep, training and food work the
              same way. Everything else is yours.
            </p>
          }
        >
          <pre className="mono overflow-x-auto text-[clamp(0.875rem,2.1vw,1.1875rem)] leading-[1.8]">
            {"CREATE TABLE week (\n  sleep     hours "}
            <NotNull />
            {",\n  training  hours "}
            <NotNull />
            {",\n  food      hours "}
            <NotNull />
            {",\n  the_rest  hours\n);"}
          </pre>
        </Section>

        <Section
          number="02"
          title="The parts"
          aside={
            <>
              <p>Use one or all of them. Each does one job and keeps plain records you own.</p>
              <p className="mt-6 text-ink">How to read them</p>
              <ul className="mt-1">
                {RULES.map((rule) => (
                  <li key={rule} className="border-t border-rule py-1.5">
                    {rule}
                  </li>
                ))}
              </ul>
            </>
          }
        >
          <Part
            id="body"
            name="168 Body"
            sample={
              <>
                <div className={`${look.surface} p-5`}>
                  <Sample />
                  <p className={`${look.words} mt-3`}>Upper A</p>
                  <p className="mt-3 text-[1.0625rem] leading-snug">
                    <b className="block">Today, a day late.</b>
                    Slide the session. Don&apos;t double up.
                  </p>
                </div>
                <Rows
                  rows={[
                    ["8 to 20 sets per muscle", "ok"],
                    ["Core in every session", "ok"],
                    ["No back-to-back leg days", "ok"],
                  ]}
                />
              </>
            }
          >
            Write a training block as one file. The plan is checked before you lift, and each day you get
            the session that&apos;s due, even after you miss one.
          </Part>

          <Part
            id="week"
            name="168 Week"
            sample={
              <>
                <div className={`${look.surface} p-5`}>
                  <Sample />
                  <p className={`${look.big} mt-3`}>88</p>
                  <div className="mt-6">
                    <Bar fill={88} post={85} label="Win" />
                  </div>
                  <p className="mt-2 text-[1.0625rem] font-bold">The week is won, 7 of 8.</p>
                </div>
                <div className="[&>div:first-child]:border-t-0">
                  <Goal name="Lifting" done={4} of={4} />
                  <Goal name="Reading" done={3} of={4} />
                </div>
              </>
            }
          >
            Pick a few goals you can count. Reach 85% of them and the week is a win. The season keeps
            your record.
          </Part>

          <Part
            id="learn"
            name="168 Learn"
            sample={
              <>
                <Sample />
                <div className="mt-1 border-t-2 border-ink">
                  <Rows
                    rows={[
                      ["Quote found, numbers match", "kept"],
                      ["Quote found, number differs", "dropped"],
                      ["Quote not in the paper", "dropped"],
                    ]}
                  />
                </div>
              </>
            }
          >
            Pick topics. It finds open-access research, writes short notes, and drops any finding whose
            quote or numbers aren&apos;t in the paper. A real quote can still be misread, so the source is
            always linked.
          </Part>

          <Part
            id="desk"
            name="168 Desk"
            sample={
              <>
                <Sample />
                <ul className="mt-1 border-t-2 border-ink text-[1.0625rem]">
                  <li className="border-b border-rule py-3">Two of four sessions done. Upper body today.</li>
                  <li className="border-b border-rule py-3">One goal is behind: reading.</li>
                </ul>
                <div className={`${look.gate} mt-4`}>
                  <p className="text-sm text-ink-2">Your call</p>
                  <p className="text-xl font-bold leading-tight tracking-[-0.02em]">
                    Move Saturday&apos;s session to Sunday?
                  </p>
                </div>
              </>
            }
          >
            An agent that reads your plan, your week and your notes, then tells you what matters today. It
            asks before it changes anything. It runs on Hermes Agent, made by Nous Research.
          </Part>
        </Section>

        <Section number="03" title="What it won't do">
          <ul className="max-w-[44rem] text-[1.0625rem]">
            {LIMITS.map(([limit, why]) => (
              <li key={limit} className="border-t border-rule py-3 first:border-t-0 first:pt-0">
                <b>{limit}</b> <span className="text-ink-2">{why}</span>
              </li>
            ))}
          </ul>
        </Section>
      </div>
    </main>
  );
}
