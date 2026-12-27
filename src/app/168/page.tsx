import type { Metadata } from "next";
import { Page, Section } from "@/components/site";
import { HourGrid } from "./hour-grid";

const description =
  "Small self-hosted tools for staying fit and keeping a week in order, by Null Design. Draft.";

export const metadata: Metadata = {
  title: "null 168",
  description,
  alternates: { canonical: "/168" },
  openGraph: { title: "null 168", description, url: "/168" },
  robots: { index: false, follow: false },
};

const FACTS = [
  ["Made by", "Null Design"],
  ["Runs on", "your own machine"],
  ["Status", "in use in the studio, not released"],
];

const SEASON = [..."WWLWWWLWWWLW"];

const LIMITS = [
  ["Diagnose you.", "It plans training. Pain and symptoms are for a doctor."],
  ["Fill every hour.", "Open hours are counted, never scheduled for you."],
  ["Act alone.", "Anything that changes your plan or your accounts waits for a yes."],
];

function Part({
  id,
  name,
  children,
  sample,
  label,
}: {
  id: string;
  name: string;
  children: React.ReactNode;
  sample: React.ReactNode;
  label: string;
}) {
  return (
    <article
      id={id}
      className="grid gap-5 border-t border-rule py-8 first:border-t-0 first:pt-0 last:pb-0 lg:grid-cols-2 lg:gap-10"
    >
      <div>
        <h3 className="text-[1.75rem] font-medium leading-[1.1] tracking-[-0.025em]">{name}</h3>
        <p className="mt-3 max-w-[32rem] text-ink-2">{children}</p>
      </div>
      <div className="min-w-0 border border-rule bg-paper-2 p-4">
        <p className="meta mb-3">{label}</p>
        {sample}
      </div>
    </article>
  );
}

function Checks({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="mono text-[0.8125rem] leading-[1.65]">
      {rows.map(([check, result]) => (
        <div key={check} className="flex justify-between gap-4">
          <dt>{check}</dt>
          <dd className={result === "dropped" ? "text-ink-2" : "text-accent"}>{result}</dd>
        </div>
      ))}
    </dl>
  );
}

const NotNull = () => <span className="text-accent">NOT NULL</span>;

export default function Null168() {
  return (
    <Page>
      <section className="py-12 md:py-20">
        <p className="meta">Draft · sample data throughout</p>
        <h1 className="-ml-[0.04em] mt-6 text-[clamp(4rem,17vw,11rem)] font-medium leading-[0.86] tracking-[-0.045em]">
          null 168
        </h1>
        <div className="mt-10 grid gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="text-balance text-[clamp(1.5rem,3.2vw,2.25rem)] leading-[1.2] tracking-[-0.018em]">
              Everyone gets 168 hours. Run yours.
            </p>
            <p className="mt-4 max-w-[36rem] text-lg leading-relaxed text-ink-2">
              Small tools for staying fit and keeping a life in order. Train to a plan, keep score of
              the week, learn from research you can check, and have one desk that ties it together.
            </p>
          </div>
          <dl className="self-end text-sm md:col-span-5">
            {FACTS.map(([k, v]) => (
              <div key={k} className="grid grid-cols-3 border-t border-rule py-2 last:border-b">
                <dt className="meta pt-0.5">{k}</dt>
                <dd className="col-span-2">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="hours" className="border-t border-rule-strong pb-14 pt-4 md:pb-20">
        <div className="mb-4 flex flex-wrap justify-between gap-x-6 gap-y-1">
          <h2 id="hours" className="meta">
            A sample week, every hour of it
          </h2>
          <p className="meta">Select an hour to change it</p>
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
        <pre className="mono overflow-x-auto text-[clamp(0.875rem,2.1vw,1.1875rem)] leading-[1.7]">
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
        aside={<p>Use one or all of them. Each does one job and keeps plain records you own.</p>}
      >
        <Part
          id="body"
          name="168 Body"
          label="Sample plan check"
          sample={
            <Checks
              rows={[
                ["8 to 20 sets per muscle", "ok"],
                ["core in every session", "ok"],
                ["no back-to-back leg days", "ok"],
                ["a missed day slides", "ok"],
              ]}
            />
          }
        >
          Write a training block as one file. The plan is checked before you lift, and each day you get
          the session that&apos;s due, even after you miss one.
        </Part>

        <Part
          id="week"
          name="168 Week"
          label="Sample season"
          sample={
            <>
              <div
                role="img"
                aria-label="Sample season: nine wins, three losses, week 13 in progress"
                className="mono grid grid-cols-[repeat(13,minmax(0,1fr))] gap-1 text-xs"
              >
                {SEASON.map((r, i) => (
                  <span
                    key={i}
                    className={`grid aspect-square place-items-center border ${
                      r === "W" ? "border-ink bg-ink text-paper-2" : "border-ink-3 text-ink-2"
                    }`}
                  >
                    {r}
                  </span>
                ))}
                <span className="grid aspect-square place-items-center border border-dashed border-accent text-accent">
                  13
                </span>
              </div>
              <p className="mt-3 flex justify-between gap-4 text-sm text-ink-2">
                <span>9 wins, 3 losses</span>
                <span>week 13 in progress</span>
              </p>
            </>
          }
        >
          Pick a few goals you can count. Reach 85% of them and the week is a win. The season keeps your
          record.
        </Part>

        <Part
          id="learn"
          name="168 Learn"
          label="Sample source check"
          sample={
            <Checks
              rows={[
                ["quote found, numbers match", "kept"],
                ["quote found, number differs", "dropped"],
                ["quote not in the paper", "dropped"],
              ]}
            />
          }
        >
          Pick topics. It finds open-access research, writes short notes, and drops any finding whose
          quote or numbers aren&apos;t in the paper. A real quote can still be misread, so the source is
          always linked.
        </Part>

        <Part
          id="desk"
          name="168 Desk"
          label="Sample morning"
          sample={
            <ul className="text-[0.9375rem]">
              {["Two of four sessions done. Upper body today.", "One goal is behind: reading."].map(
                (line) => (
                  <li key={line} className="border-b border-rule pb-2 pt-2 first:pt-0">
                    {line}
                  </li>
                ),
              )}
              <li className="pt-2">
                <span className="mono mr-2 inline-block border border-accent px-1.5 text-2xs text-accent">
                  YOUR CALL
                </span>
                Move Saturday&apos;s session to Sunday?
              </li>
            </ul>
          }
        >
          An agent that reads your plan, your week and your notes, then tells you what matters today. It
          asks before it changes anything. It runs on Hermes Agent, made by Nous Research.
        </Part>
      </Section>

      <Section number="03" title="What it won't do">
        <ul className="max-w-[44rem]">
          {LIMITS.map(([limit, why]) => (
            <li key={limit} className="border-t border-rule py-3 first:border-t-0 first:pt-0">
              <span className="font-medium">{limit}</span> <span className="text-ink-2">{why}</span>
            </li>
          ))}
        </ul>
      </Section>
    </Page>
  );
}
