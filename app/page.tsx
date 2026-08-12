import type { Metadata } from "next";
import Reveal from "./_components/reveal";
import Nav from "./_components/nav";

export const metadata: Metadata = {
  title: "Martinez Plumbing — Merced's 5-Star Plumber",
};

const PHONE = "(209) 233-4992";
const PHONE_TEL = "+12092334992";

const Chapter = ({ n, label }: { n: string; label: string }) => (
  <div className="flex items-baseline gap-3 font-mono text-[10px] uppercase tracking-[0.22em]">
    <span className="text-bronze tnum">§ {n}</span>
    <span className="text-ink-mute">{label}</span>
  </div>
);

const StarRow = ({ count = 5 }: { count?: number }) => (
  <div className="flex gap-1 text-gold">
    {Array.from({ length: count }).map((_, i) => (
      <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ))}
  </div>
);

export default function Home() {
  return (
    <div id="top" className="relative min-h-[100dvh] text-ink">
      <Nav phone={PHONE} phoneTel={PHONE_TEL} />

      {/* ========== HERO — Editorial Split ========== */}
      <header className="relative pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <Reveal>
            <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-14">
              {/* Left — massive editorial title */}
              <div className="md:col-span-7">
                <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-mute">
                  <span className="tnum">EST. 2018</span>
                  <span>·</span>
                  <span>Merced, California</span>
                  <span>·</span>
                  <span>Vol. VIII</span>
                </div>
                <h1 className="mt-8 font-display text-[3.8rem] font-normal leading-[0.95] tracking-[-0.02em] md:text-[7rem]">
                  Merced&rsquo;s
                  <br />
                  <span className="italic text-bronze">5-star</span> plumber.
                </h1>
                <p className="mt-8 max-w-xl font-body text-lg leading-[1.7] text-ink-mid md:text-xl">
                  Twenty-five reviews on the record. Not one below five stars.
                  Carlos Martinez runs the shop, technician Felix runs
                  alongside, and both get named by first name in the reviews
                  &mdash; which is rare enough to be worth saying out loud.
                </p>

                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <a
                    href={`tel:${PHONE_TEL}`}
                    className="group inline-flex items-center gap-3 rounded-full bg-deep pl-6 pr-1.5 py-2 font-mono text-[14px] font-medium text-paper transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-bronze"
                  >
                    <span className="tnum">Call {PHONE}</span>
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-paper text-deep transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                        <path d="M7 17L17 7M17 7H8M17 7v9" />
                      </svg>
                    </span>
                  </a>
                  <a
                    href="#reviews"
                    className="inline-flex items-center gap-2 rounded-full border border-hairline-strong px-5 py-3 font-sans text-[13px] uppercase tracking-[0.14em] text-ink-mid transition-colors hover:text-ink hover:border-ink"
                  >
                    Read the reviews
                  </a>
                </div>
              </div>

              {/* Right — asymmetric bento of trust */}
              <div className="md:col-span-5">
                <div className="grid grid-cols-6 gap-4 md:gap-5">
                  <div className="col-span-6 bezel rounded-3xl p-2">
                    <div className="bezel-inner rounded-[calc(1.5rem-0.5rem)] p-7">
                      <div className="flex items-baseline justify-between">
                        <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-mute">
                          Aggregate rating
                        </div>
                        <StarRow />
                      </div>
                      <div className="mt-4 flex items-baseline gap-3">
                        <span className="font-display text-[5rem] font-normal leading-none tnum">
                          5.0
                        </span>
                        <span className="font-mono text-sm text-ink-mute tnum">
                          / 25 reviews
                        </span>
                      </div>
                      <p className="mt-4 font-body italic text-ink-mid">
                        &ldquo;Every review found is positive. Not one below
                        five.&rdquo;
                      </p>
                    </div>
                  </div>
                  <div className="col-span-3 bezel rounded-2xl p-1.5">
                    <div className="bezel-inner rounded-[calc(1rem-0.375rem)] px-4 py-4">
                      <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-ink-mute">
                        BuildZoom
                      </div>
                      <div className="mt-1 font-display text-3xl font-normal tnum">
                        100
                      </div>
                      <div className="mt-1 font-mono text-[10px] text-ink-mute">
                        Top 13% CA
                      </div>
                    </div>
                  </div>
                  <div className="col-span-3 bezel rounded-2xl p-1.5">
                    <div className="bezel-inner rounded-[calc(1rem-0.375rem)] px-4 py-4">
                      <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-ink-mute">
                        BBB
                      </div>
                      <div className="mt-1 font-display text-3xl font-normal">
                        A+
                      </div>
                      <div className="mt-1 font-mono text-[10px] text-ink-mute">
                        0 complaints
                      </div>
                    </div>
                  </div>
                  <div className="col-span-6 bezel rounded-2xl p-1.5">
                    <div className="bezel-inner rounded-[calc(1rem-0.375rem)] px-4 py-3">
                      <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-ink-mute">
                        CSLB License · C-36 Plumbing
                      </div>
                      <div className="mt-1 font-mono text-base tnum text-ink">
                        #1040552 <span className="text-bronze">· Active</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Editorial credit line */}
        <div className="mt-24 border-t border-hairline">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-5 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-mute md:flex-row md:px-10">
            <span>Owner &middot; Carlos Martinez</span>
            <span>Field technician &middot; Felix</span>
            <span>Written estimate before &middot; Receipt after</span>
          </div>
        </div>
      </header>

      {/* ========== NAMED TESTIMONIALS — the star of the page ========== */}
      <section id="reviews" className="relative bg-paper-warm py-24 md:py-40">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <Reveal>
            <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end">
              <div className="md:col-span-8">
                <Chapter n="01" label="What Neighbors Say — On The Record" />
                <h2 className="mt-6 font-display text-4xl font-normal leading-[1.0] tracking-[-0.02em] md:text-[5.4rem]">
                  Named reviewers.
                  <br />
                  <span className="italic text-bronze">Actual names,</span> not
                  &ldquo;a customer.&rdquo;
                </h2>
              </div>
              <p className="md:col-span-4 max-w-md font-body text-lg leading-[1.65] text-ink-mid">
                Every review on Birdeye is signed. That&rsquo;s not typical in
                the residential trades, and it&rsquo;s the single strongest
                thing we can show you about how the work actually reads.
              </p>
            </div>
          </Reveal>

          {/* Featured pull-quote — Maribel Navarro */}
          <Reveal delay={80}>
            <div className="mt-16 bezel rounded-[2rem] p-2">
              <div className="bezel-inner rounded-[calc(2rem-0.5rem)] p-10 md:p-16">
                <div className="flex items-center gap-3">
                  <StarRow />
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-mute">
                    10 / 10 &middot; Would recommend
                  </span>
                </div>
                <blockquote className="mt-8 font-display italic text-[2.2rem] font-normal leading-[1.15] tracking-[-0.01em] text-ink md:text-[3.4rem]">
                  &ldquo;Carlos Martinez was efficient, professional, friendly
                  and knowledgeable. Ten out of ten.&rdquo;
                </blockquote>
                <div className="mt-10 flex flex-col justify-between gap-4 border-t border-hairline pt-6 md:flex-row md:items-center">
                  <div>
                    <div className="font-display text-xl font-normal">
                      Maribel Navarro
                    </div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-mute">
                      Plumbing repair &middot; Merced
                    </div>
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-mute">
                    Verified &middot; Birdeye
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Three more named cards */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                name: "Lou Ann Middlekauff",
                context: "Pipe & faucet replacement",
                quote:
                  "Carlos and Felix replaced piping and a faucet quickly and very neatly. Both men were polite and professional and explained the work as they went &mdash; which she specifically appreciated.",
              },
              {
                name: "The Olive Connoisseur",
                context: "Faucet replacement · family home",
                quote:
                  "Had the crew out to replace a kitchen faucet at a family home. Clean install, no leaks, no damage to the cabinetry, and a written estimate before the work began.",
              },
              {
                name: "Adeline Rozier",
                context: "General residential plumbing",
                quote:
                  "Fair rates, walked the customer through what was being replaced and why, cleaned up completely. Would call again for anything under the sink or behind the wall.",
              },
            ].map((r, i) => (
              <Reveal key={r.name} delay={160 + i * 80}>
                <article className="bezel rounded-3xl p-2 h-full">
                  <div className="bezel-inner flex h-full flex-col rounded-[calc(1.5rem-0.5rem)] p-7">
                    <StarRow />
                    <p
                      className="mt-5 font-display italic text-lg leading-[1.55] text-ink md:text-xl"
                      dangerouslySetInnerHTML={{ __html: `&ldquo;${r.quote}&rdquo;` }}
                    />
                    <div className="mt-auto pt-8 border-t border-hairline">
                      <div className="font-display text-base font-normal">
                        {r.name}
                      </div>
                      <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-mute">
                        {r.context}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========== SERVICES — Editorial articles ========== */}
      <section id="services" className="relative py-24 md:py-40">
        <div className="mx-auto max-w-6xl px-5 md:px-10">
          <Reveal>
            <Chapter n="02" label="What We&rsquo;re Called For" />
            <div className="mt-6 grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end">
              <h2 className="md:col-span-8 font-display text-4xl font-normal leading-[1.0] tracking-[-0.02em] md:text-6xl">
                Faucets to sewer laterals.
                <br />
                Under the sink to under the yard.
              </h2>
              <p className="md:col-span-4 font-body text-base leading-[1.65] text-ink-mid">
                Owner-operated residential plumbing. Nothing outsourced, no
                sub-crews, no upsell. What we do and don&rsquo;t do is listed
                honestly.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 divide-y divide-hairline">
            {[
              {
                num: "01",
                h: "Faucet replacement and installation",
                b: "Kitchen and bath faucet replacement. Reviewers name this specifically: no leaks after the install, no damage to the surrounding cabinetry or countertops, done in one visit.",
              },
              {
                num: "02",
                h: "Pipe repair and replacement",
                b: "Rotted, root-infested, and collapsing supply and drain piping — cleared, replaced, and where the original geometry caused the failure, re-configured so the elbow joint doesn&rsquo;t fail again in the same place.",
              },
              {
                num: "03",
                h: "Sewer and drain line repair",
                b: "Diagnosis and repair of root intrusion and collapsed sections in main line and branch drains. Camera work when needed, spot-repair when possible, replacement when the pipe is done.",
              },
              {
                num: "04",
                h: "Drain clearing",
                b: "Kitchen, bath, laundry, main-line clogs. Cabled or hydro-jetted depending on cause. The service most customers first call about; often the reason we get called back for the underlying pipe.",
              },
              {
                num: "05",
                h: "Kitchen and bathroom plumbing",
                b: "Rough-in, re-pipe, and fixture work for remodels — the plumbing side of the remodel your general contractor scoped without a plumber.",
              },
              {
                num: "06",
                h: "Water heater service",
                b: "Diagnosis, service, and replacement of failed tanks. Sizing, permit-pull where required, and haul-away of the old unit.",
              },
              {
                num: "07",
                h: "General residential plumbing repair",
                b: "The service call that doesn&rsquo;t neatly fit a category. We arrive, we scope, we quote, and we tell you honestly if it&rsquo;s a plumbing problem or a different trade&rsquo;s problem.",
              },
            ].map((row) => (
              <div key={row.num} className="grid grid-cols-1 gap-6 py-8 md:grid-cols-12">
                <div className="md:col-span-2 font-mono text-sm text-bronze tnum">
                  {row.num}
                </div>
                <h3 className="md:col-span-4 font-display text-2xl font-normal leading-tight text-ink md:text-3xl">
                  {row.h}
                </h3>
                <p className="md:col-span-6 font-body text-[15px] leading-[1.75] text-ink-mid md:text-base">
                  {row.b}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== PROCESS — Written estimate + receipt conceit ========== */}
      <section id="process" className="relative border-y border-hairline-strong bg-paper-deep py-24 md:py-40">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <Reveal>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
              <div className="md:col-span-8">
                <Chapter n="03" label="How A Call Runs" />
                <h2 className="mt-6 font-display text-4xl font-normal leading-[1.0] tracking-[-0.02em] md:text-6xl">
                  Written estimate before.
                  <br />
                  <span className="italic text-bronze">Receipt when we finish.</span>
                </h2>
              </div>
              <p className="md:col-span-4 font-body text-base leading-[1.65] text-ink-mid">
                Two pieces of paper you get every time. Neither is optional.
                Reviewers name both.
              </p>
            </div>

            <ol className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3 lg:grid-cols-5">
              {[
                { n: "01", h: "Call in", b: "Reach us at (209) 233-4992. If we can&rsquo;t answer, the callback is same-day within business hours." },
                { n: "02", h: "Diagnose on-site", b: "Carlos or Felix arrives, scopes the problem, and tells you what&rsquo;s actually happening. If it&rsquo;s not a plumbing problem, we say so." },
                { n: "03", h: "Written estimate", b: "Line-item scope with parts and labor before any work starts. You approve it in writing. No verbal &ldquo;we&rsquo;ll see when we open it up.&rdquo;" },
                { n: "04", h: "Do the work", b: "Clean install, protected floors and cabinetry, and we walk through what we&rsquo;re doing as we go &mdash; that&rsquo;s the review theme, not a claim." },
                { n: "05", h: "Receipt", b: "Line-item receipt at the finish showing what was replaced, what was serviced, and what&rsquo;s warrantied for how long. Paper you can hand your insurer or landlord." },
              ].map((step) => (
                <li key={step.n} className="bezel rounded-2xl p-1.5">
                  <div className="bezel-inner rounded-[calc(1rem-0.375rem)] p-6">
                    <div className="flex items-baseline justify-between">
                      <span className="font-display text-3xl font-normal text-bronze tnum">
                        {step.n}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-mute">
                        Step
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-normal text-ink">
                      {step.h}
                    </h3>
                    <p
                      className="mt-2 font-body text-[14px] leading-[1.65] text-ink-mid"
                      dangerouslySetInnerHTML={{ __html: step.b }}
                    />
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* ========== CREW — Owner + Felix ========== */}
      <section id="crew" className="relative py-24 md:py-40">
        <div className="mx-auto max-w-6xl px-5 md:px-10">
          <Reveal>
            <Chapter n="04" label="Who Actually Shows Up" />
            <h2 className="mt-6 font-display text-4xl font-normal leading-[1.0] tracking-[-0.02em] md:text-6xl">
              Two names on the truck.
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
            <Reveal>
              <article className="bezel rounded-[2rem] p-2 h-full">
                <div className="bezel-inner rounded-[calc(2rem-0.5rem)] p-10 h-full flex flex-col">
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-bronze">
                    Owner &middot; License holder
                  </div>
                  <div className="mt-5 font-display text-5xl font-normal leading-tight tracking-tight md:text-6xl">
                    Carlos
                    <br />
                    <span className="italic text-bronze">Martinez.</span>
                  </div>
                  <p className="mt-8 font-body text-base leading-[1.75] text-ink-mid">
                    Runs the shop, holds the CSLB license (#1040552, C-36
                    Plumbing, active since 2018), and is the person who quotes
                    every job. Named individually in reviews by first name.
                  </p>
                  <div className="mt-auto pt-8 border-t border-hairline font-mono text-[11px] uppercase tracking-[0.18em] text-ink-mute">
                    Also on the license: Carlos Martinez Jr.
                  </div>
                </div>
              </article>
            </Reveal>
            <Reveal delay={100}>
              <article className="bezel rounded-[2rem] p-2 h-full">
                <div className="bezel-inner rounded-[calc(2rem-0.5rem)] p-10 h-full flex flex-col">
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-bronze">
                    Field technician
                  </div>
                  <div className="mt-5 font-display text-5xl font-normal leading-tight tracking-tight md:text-6xl">
                    &mdash; Felix.
                  </div>
                  <p className="mt-8 font-body text-base leading-[1.75] text-ink-mid">
                    Runs alongside Carlos on repipes, faucet replacements, and
                    the calls big enough to warrant two hands. Named
                    specifically by Lou Ann Middlekauff and other customers.
                    Small-shop plumbing is a two-name business here; we might
                    as well tell you both.
                  </p>
                  <div className="mt-auto pt-8 border-t border-hairline font-mono text-[11px] uppercase tracking-[0.18em] text-ink-mute">
                    Named individually in review text
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ========== STANDARDS — Long-form dark band ========== */}
      <section className="relative bg-deep py-28 md:py-44">
        <div className="mx-auto max-w-4xl px-5 md:px-10">
          <Reveal>
            <div className="flex items-baseline gap-3 font-mono text-[10px] uppercase tracking-[0.22em]">
              <span className="text-gold tnum">§ 05</span>
              <span className="text-paper/60">The Standard</span>
            </div>
            <p
              className="dropcap mt-10 font-display text-xl leading-[1.75] text-paper md:text-2xl"
            >
              A perfect 5.0 across 25 reviews is not an accident, and it is not
              a marketing claim. It is what happens when a small shop cares
              about the second visit as much as the first. We&rsquo;ve been an
              owner-operated residential plumber in Merced since June 2018.
              We hold a CSLB C-36 Plumbing license, #1040552, in active
              standing. Better Business Bureau lists us at A+ with no
              complaints on file. BuildZoom scored us 100 &mdash; top 13% of
              California&rsquo;s 336,931 licensed contractors.
            </p>
            <p className="mt-8 font-body text-lg leading-[1.85] text-paper/80">
              What that record actually means for you: Carlos or Felix will
              show up, tell you honestly what the problem is, put an estimate
              in writing before any work starts, protect your cabinetry and
              flooring during the job, and hand you a line-item receipt when
              we&rsquo;re done. That is what every one of those 25 reviews is
              describing, in slightly different words, at slightly different
              addresses across Merced County.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ========== COVERAGE + HOURS ========== */}
      <section className="relative py-24 md:py-40">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <Reveal>
            <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
              <div className="md:col-span-5">
                <Chapter n="06" label="Coverage" />
                <h2 className="mt-6 font-display text-4xl font-normal leading-[1.0] tracking-[-0.02em] md:text-5xl">
                  Merced first.
                  <br />
                  <span className="italic text-bronze">The county too.</span>
                </h2>
                <p className="mt-8 font-body text-lg leading-[1.7] text-ink-mid">
                  Based in Merced, working across Merced County. Ask if
                  you&rsquo;re on the edge — we&rsquo;ll tell you honestly
                  whether it&rsquo;s a fit or whether you should call somebody
                  closer.
                </p>
              </div>
              <div className="md:col-span-7">
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                  {[
                    { c: "Merced", tag: "Home base" },
                    { c: "Atwater", tag: "Regular" },
                    { c: "Winton", tag: "Regular" },
                    { c: "Livingston", tag: "Regular" },
                    { c: "Delhi", tag: "On request" },
                    { c: "Ballico", tag: "On request" },
                  ].map((c) => (
                    <div
                      key={c.c}
                      className="rounded-2xl border border-hairline bg-paper-warm px-5 py-6"
                    >
                      <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-bronze">
                        {c.tag}
                      </div>
                      <div className="mt-3 font-display text-xl font-normal text-ink">
                        {c.c}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 rounded-2xl border border-hairline-strong bg-paper-warm p-6">
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-mute">
                    Hours
                  </div>
                  <div className="mt-2 font-display text-2xl font-normal">
                    Monday &ndash; Friday
                    <span className="text-bronze"> · 8:00 AM &ndash; 5:00 PM</span>
                  </div>
                  <p className="mt-2 font-body text-sm text-ink-mid">
                    Closed Saturday and Sunday &mdash; we do this so the crew
                    that shows up on Monday is rested and the job gets the
                    focus it needs.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ========== FAQ ========== */}
      <section id="faq" className="relative bg-paper-warm py-24 md:py-40">
        <div className="mx-auto max-w-5xl px-5 md:px-10">
          <Reveal>
            <Chapter n="07" label="Before You Call" />
            <h2 className="mt-6 font-display text-4xl font-normal leading-[1.0] tracking-[-0.02em] md:text-6xl">
              Common questions,
              <br />
              answered plain.
            </h2>
          </Reveal>

          <div className="mt-14 space-y-3">
            {[
              {
                q: "Are you licensed and insured?",
                a: "Yes. CSLB #1040552, C-36 Plumbing classification, active. Better Business Bureau lists us at A+ with zero complaints on file. Insurance certificate available on request.",
              },
              {
                q: "Do you provide a written estimate before starting?",
                a: "Always. Line-item scope with parts and labor before any work starts. You approve it in writing. This is what reviewers name specifically when they explain why they keep calling us.",
              },
              {
                q: "Do you provide a receipt?",
                a: "Every job. Line-item receipt at the finish showing what was replaced, what was serviced, and what&rsquo;s warrantied for how long. Paper you can hand to your insurer, landlord, or the next homeowner.",
              },
              {
                q: "What areas do you serve?",
                a: "Merced and Merced County — Atwater, Winton, Livingston, and out to Delhi and Ballico on request. If you&rsquo;re on the edge, call and ask.",
              },
              {
                q: "What are your hours?",
                a: "Monday through Friday, 8:00 AM to 5:00 PM. Closed Saturday and Sunday. If it&rsquo;s a leak that can&rsquo;t wait until Monday, call anyway — the voicemail is monitored.",
              },
              {
                q: "How long does a typical job take?",
                a: "Faucet replacements and drain clears are often one visit under an hour. Repiping a section, replacing a water heater, or opening a wall to repair a leak is a day or a partial day. We give you the estimate up front so there are no surprises on the time either.",
              },
              {
                q: "Do you offer free estimates?",
                a: "For most residential jobs we scope on-site and put the estimate in writing before any work begins. Ask when you call and we&rsquo;ll tell you honestly whether the scope needs a visit first.",
              },
              {
                q: "How can I verify your license and record?",
                a: "CSLB #1040552 on cslb.ca.gov. BBB profile lists us at A+ with zero complaints. BuildZoom lists our score at 100 (top 13% of California). Every claim on this page is checkable.",
              },
            ].map((item) => (
              <details
                key={item.q}
                className="group bezel rounded-2xl p-1.5 open:bg-[rgba(122,74,30,0.05)] transition-colors"
              >
                <summary className="bezel-inner flex cursor-pointer items-center justify-between rounded-[calc(1rem-0.375rem)] px-6 py-5 marker:content-none list-none">
                  <span
                    className="font-display text-lg font-normal text-ink md:text-xl"
                    dangerouslySetInnerHTML={{ __html: item.q }}
                  />
                  <span className="grid h-8 w-8 place-items-center rounded-full border border-hairline-strong text-bronze transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-open:rotate-45">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </summary>
                <div
                  className="px-6 pt-4 pb-6 font-body text-[15px] leading-[1.75] text-ink-mid"
                  dangerouslySetInnerHTML={{ __html: item.a }}
                />
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CONTACT — Phone card hero ========== */}
      <section id="contact" className="relative py-24 md:py-40">
        <div className="mx-auto max-w-6xl px-5 md:px-10">
          <Reveal>
            <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-14 md:items-center">
              <div className="md:col-span-7">
                <Chapter n="08" label="One Number" />
                <p className="mt-6 font-mono text-xs uppercase tracking-[0.22em] text-ink-mute">
                  Ask for Carlos.
                </p>
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="mt-6 block font-display text-[3.4rem] font-normal leading-none tracking-[-0.03em] text-ink transition-colors hover:text-bronze md:text-[6.4rem] tnum"
                >
                  (209) 233-4992
                </a>
                <p className="mt-8 max-w-lg font-body text-lg leading-[1.7] text-ink-mid">
                  Merced and Merced County. Mon &ndash; Fri, 8 to 5. Written
                  estimate before we start, receipt when we finish, and Carlos
                  or Felix will be the one on the job.
                </p>
              </div>
              <div className="md:col-span-5">
                <div className="bezel rounded-3xl p-2">
                  <div className="bezel-inner rounded-[calc(1.5rem-0.5rem)] p-8">
                    <div className="grid grid-cols-1 gap-6 text-sm">
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-mute">
                          Address
                        </div>
                        <div className="mt-2 font-body text-ink">
                          1747 Shady Hollow Ct
                          <br />
                          Merced, CA 95340
                        </div>
                      </div>
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-mute">
                          License
                        </div>
                        <div className="mt-2 font-mono text-ink">
                          CSLB #1040552 · C-36 · Active
                        </div>
                      </div>
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-mute">
                          Verified profiles
                        </div>
                        <ul className="mt-2 space-y-1.5 font-body text-ink-mid">
                          <li>
                            <a
                              href="https://reviews.birdeye.com/martinez-plumbing-166546635111794"
                              target="_blank"
                              rel="noreferrer"
                              className="hover:text-bronze transition-colors"
                            >
                              Birdeye · 5.0 across 25 →
                            </a>
                          </li>
                          <li>
                            <a
                              href="https://www.bbb.org/us/ca/merced/profile/plumber/martinez-plumbing-1126-850042172"
                              target="_blank"
                              rel="noreferrer"
                              className="hover:text-bronze transition-colors"
                            >
                              BBB · A+ profile →
                            </a>
                          </li>
                          <li>
                            <a
                              href="https://www.facebook.com/p/Martinez-Plumbing-100054382592948/"
                              target="_blank"
                              rel="noreferrer"
                              className="hover:text-bronze transition-colors"
                            >
                              Facebook →
                            </a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer className="relative border-t border-hairline bg-paper py-14">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            <div>
              <div className="font-display text-2xl italic">
                Martinez <span className="not-italic font-normal">Plumbing</span>
              </div>
              <p className="mt-3 font-body text-sm leading-[1.6] text-ink-mid">
                Owner-operated residential plumbing in Merced, California
                since June 2018. Carlos and Felix on every call.
              </p>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-mute">
                Contact
              </div>
              <div className="mt-3 space-y-1 font-body text-sm text-ink-mid">
                <div>
                  <a href={`tel:${PHONE_TEL}`} className="font-mono text-ink hover:text-bronze transition-colors tnum">
                    {PHONE}
                  </a>
                </div>
                <div>1747 Shady Hollow Ct, Merced, CA 95340</div>
                <div>Mon &ndash; Fri &middot; 8 AM &ndash; 5 PM</div>
              </div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-mute">
                Credentials
              </div>
              <div className="mt-3 space-y-1 font-mono text-sm text-ink-mid">
                <div>CSLB #1040552 · Active</div>
                <div>C-36 Plumbing classification</div>
                <div>BuildZoom 100 · Top 13% CA</div>
                <div>BBB A+ · 0 complaints</div>
              </div>
            </div>
          </div>
          <div className="mt-12 flex flex-col justify-between gap-4 border-t border-hairline pt-6 md:flex-row">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-mute">
              © 2026 Martinez Plumbing · Merced, California
            </div>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-mute">
              5.0 &middot; 25 reviews &middot; 0 complaints
            </div>
          </div>
        </div>
      </footer>

      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Plumber",
            name: "Martinez Plumbing",
            description:
              "Owner-operated residential plumber in Merced, California. CSLB #1040552 active. BBB A+. 5.0 across 25 reviews.",
            telephone: PHONE_TEL,
            address: {
              "@type": "PostalAddress",
              streetAddress: "1747 Shady Hollow Ct",
              addressLocality: "Merced",
              addressRegion: "CA",
              postalCode: "95340",
              addressCountry: "US",
            },
            areaServed: ["Merced", "Merced County", "Atwater", "Winton", "Livingston"],
            openingHoursSpecification: [
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                opens: "08:00",
                closes: "17:00",
              },
            ],
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "5.0",
              reviewCount: "25",
            },
            hasCredential: [
              { "@type": "EducationalOccupationalCredential", name: "CSLB #1040552 · C-36 Plumbing · Active" },
              { "@type": "EducationalOccupationalCredential", name: "BBB A+ · 0 complaints" },
            ],
            sameAs: [
              "https://reviews.birdeye.com/martinez-plumbing-166546635111794",
              "https://www.facebook.com/p/Martinez-Plumbing-100054382592948/",
              "https://www.bbb.org/us/ca/merced/profile/plumber/martinez-plumbing-1126-850042172",
            ],
          }),
        }}
      />
    </div>
  );
}
