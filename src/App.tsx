import { useEffect, useMemo, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import BlurText from './components/BlurText/BlurText';
import { Icons8Icon } from './components/Icons8Icon';
import { EXPERIENCES, FAQS, PROPERTY, RATES, STAGE_CHAPTERS } from './data/madiGiri';

type SeasonKey = 'manta' | 'peak';
type BoardKey = 'bb' | 'hb' | 'fb';
type TransferKey = 'drv' | 'speedboat';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [chapterId, setChapterId] = useState<string>(STAGE_CHAPTERS[0].id);
  const [season, setSeason] = useState<SeasonKey>('manta');
  const [board, setBoard] = useState<BoardKey>('bb');
  const [nights, setNights] = useState<number>(5);
  const [transfer, setTransfer] = useState<TransferKey>('drv');
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    document.documentElement.classList.add('reveal-armed');
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));

    const revealInView = () => {
      const vh = window.innerHeight || 900;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
      nodes.forEach((node) => {
        if (node.getBoundingClientRect().top < vh * 0.96) {
          node.setAttribute('data-visible', 'true');
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-visible', 'true');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    nodes.forEach((node) => observer.observe(node));
    revealInView();
    window.addEventListener('scroll', revealInView, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', revealInView);
    };
  }, []);

  const activeChapter = useMemo(
    () => STAGE_CHAPTERS.find((c) => c.id === chapterId) ?? STAGE_CHAPTERS[0],
    [chapterId]
  );

  const calc = useMemo(() => {
    const rateSet = RATES[season];
    const nightly = rateSet[board];
    const roomTotal = nightly * nights;
    const otaSavings = Math.round(roomTotal * 0.15);
    return { nightly, roomTotal, otaSavings, seasonLabel: rateSet.label };
  }, [season, board, nights]);

  const boardName =
    board === 'bb' ? 'Breakfast Included' : board === 'hb' ? 'Half Board' : 'Full Board';
  const transferName =
    transfer === 'drv'
      ? 'Domestic flight to Dharavandhoo (DRV) + 10 min boat'
      : 'Scheduled direct speedboat from Malé';

  const message = `Hello Martin & Madi Giri Guest House! Direct booking request: 1x Deluxe Room for ${nights} nights during ${calc.seasonLabel} (${boardName}). Transfer: ${transferName}. Estimated direct room rate: $${calc.roomTotal} USD (before local taxes). Preferred dates: `;

  const whatsappHref = `https://wa.me/${PROPERTY.whatsappDigits}?text=${encodeURIComponent(
    message
  )}`;
  const mailtoHref = `mailto:${PROPERTY.email}?subject=${encodeURIComponent(
    `Direct Stay Request: Madi Giri Maalhos (${nights} nights)`
  )}&body=${encodeURIComponent(message)}`;

  return (
    <div className="min-h-[100svh] bg-[var(--bg)] text-[var(--ink)]">
      <div
        aria-hidden="true"
        className="scroll-progress"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* SOVEREIGN 100svh HERO: Mobile Full-Bleed Ocean Cinema -> Desktop 50/50 Architectural Split */}
      <section
        id="top"
        aria-label="Madi Giri Guest House Maalhos hero"
        className="relative min-h-[100svh] w-full overflow-hidden bg-[var(--dark)] lg:grid lg:grid-cols-12 lg:bg-[var(--bg)]"
      >
        {/* Left Photographic Stage (Full-bleed background on mobile, Left 50% sovereign stage on desktop) */}
        <div className="absolute inset-0 overflow-hidden bg-[var(--dark)] lg:relative lg:col-span-6 lg:min-h-[100svh]">
          {STAGE_CHAPTERS.map((chap) => {
            const isCurrent = chap.id === activeChapter.id;
            return (
              <img
                key={chap.id}
                src={chap.image}
                alt={chap.alt}
                width={1200}
                height={1600}
                className="stage-drift absolute inset-0 h-full w-full object-cover transition-opacity duration-500"
                style={{ opacity: isCurrent ? 1 : 0 }}
              />
            );
          })}
          <div aria-hidden="true" className="madi-mobile-scrim pointer-events-none absolute inset-0 lg:hidden" />

          {/* Desktop interactive chapter caption & switcher pinned to bottom of left stage */}
          <div
            className="absolute inset-x-0 bottom-0 hidden p-8 lg:block"
            style={{ backgroundColor: 'rgba(17, 17, 17, 0.76)' }}
          >
            <p className="m-0 text-sm text-white">{activeChapter.caption}</p>
            <div className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label="Switch hero photograph">
              {STAGE_CHAPTERS.map((chap) => (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => setChapterId(chap.id)}
                  aria-pressed={chap.id === activeChapter.id}
                  className={`whitespace-nowrap px-3 py-1.5 text-sm font-semibold transition-colors ${
                    chap.id === activeChapter.id
                      ? 'bg-[var(--accent)] text-white'
                      : 'bg-white/20 text-white hover:bg-white/30'
                  }`}
                >
                  {chap.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sovereign Editorial Hero Panel (Full-bleed foreground on mobile, Pure white 50% on desktop) */}
        <div className="relative z-20 flex min-h-[100svh] flex-col justify-between lg:col-span-6 lg:bg-[var(--bg)]">
          {/* Top Navigation — Always at the very top of the viewport on BOTH Mobile & Desktop */}
          <header className="flex h-20 items-center justify-between gap-4 px-5 md:px-10 lg:px-12">
            <a
              href="#top"
              className="whitespace-nowrap text-base font-semibold text-white lg:text-[var(--ink)]"
            >
              Madi Giri · Maalhos
            </a>

            <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
              <a
                href="#planner"
                className="text-sm font-semibold text-white/90 hover:text-white lg:text-[var(--muted)] lg:hover:text-[var(--accent)]"
              >
                Direct Rates
              </a>
              <a
                href="#biosphere"
                className="text-sm font-semibold text-white/90 hover:text-white lg:text-[var(--muted)] lg:hover:text-[var(--accent)]"
              >
                Hanifaru Bay
              </a>
              <a
                href="#faq"
                className="text-sm font-semibold text-white/90 hover:text-white lg:text-[var(--muted)] lg:hover:text-[var(--accent)]"
              >
                Arrival
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="btn-primary min-h-[42px] whitespace-nowrap px-4 text-sm"
              >
                <Icons8Icon name="calendar" color="ffffff" size={16} />
                Book Direct
              </a>
            </nav>

            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center bg-[var(--dark)]/75 text-white md:hidden"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </header>

          {menuOpen && (
            <nav
              aria-label="Mobile navigation"
              className="mx-5 flex flex-col gap-3 bg-[var(--dark)] px-5 py-5 text-white md:hidden"
            >
              <a href="#planner" className="py-1 text-base font-semibold" onClick={() => setMenuOpen(false)}>
                Direct Rates
              </a>
              <a href="#biosphere" className="py-1 text-base font-semibold" onClick={() => setMenuOpen(false)}>
                Hanifaru Bay
              </a>
              <a href="#faq" className="py-1 text-base font-semibold" onClick={() => setMenuOpen(false)}>
                Arrival &amp; FAQ
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="btn-primary mt-2 w-full"
                onClick={() => setMenuOpen(false)}
              >
                <Icons8Icon name="whatsapp" color="ffffff" size={18} />
                WhatsApp Martin
              </a>
            </nav>
          )}

          {/* Hero Main Copy & Actions — Comfortably above the fold on Mobile & Sovereign on Desktop */}
          <div className="mt-auto px-5 pt-10 pb-8 md:px-10 lg:my-auto lg:px-12 lg:py-8">
            <h1
              className="display-face m-0 text-white lg:text-[var(--ink)]"
              style={{ fontSize: 'clamp(3rem, 6.2vw, 5.4rem)', lineHeight: 0.98 }}
            >
              Madi Giri
            </h1>
            <p
              className="mt-5 max-w-[38ch] text-white/95 lg:text-[var(--ink)]"
              style={{ fontSize: 'var(--step-lead)', lineHeight: 1.38 }}
            >
              Seven quiet rooms on Maalhos Island in Baa Atoll UNESCO Biosphere Reserve, two
              minutes from Bikini Beach and minutes by boat from Hanifaru Bay manta rays.
            </p>

            <div className="mt-4">
              <BlurText
                text="5.0/5 Google Maps · 9.3/10 Booking.com (9.9 Staff · 9.8 Location)"
                delay={18}
                animateBy="words"
                direction="bottom"
                effect="drift"
                stepDuration={0.22}
                className="text-sm font-semibold text-[#c9d8ff] lg:text-[var(--accent)]"
              />
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href="#planner" className="btn-primary w-full sm:w-auto">
                <Icons8Icon name="calendar" color="ffffff" size={18} />
                Estimate Direct Stay
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 bg-white px-6 text-base font-semibold text-[var(--ink)] sm:w-auto lg:bg-[var(--surface)]"
              >
                <Icons8Icon name="whatsapp" color="1a4be0" size={18} />
                WhatsApp Martin
              </a>
            </div>

            {/* Mobile live stage switcher right inside the 100svh hero */}
            <div className="mt-6 grid grid-cols-2 gap-2 lg:hidden" role="group" aria-label="Switch island view">
              {STAGE_CHAPTERS.map((chap) => (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => setChapterId(chap.id)}
                  aria-pressed={chap.id === activeChapter.id}
                  className={`whitespace-nowrap px-3 py-2 text-center text-sm font-semibold transition-colors ${
                    chap.id === activeChapter.id
                      ? 'bg-[var(--accent)] text-white'
                      : 'bg-black/55 text-white'
                  }`}
                >
                  {chap.label}
                </button>
              ))}
            </div>
          </div>

          {/* Desktop Bottom Proof Strip anchoring the 100svh right column */}
          <div className="hidden grid-cols-3 gap-6 bg-[var(--surface)] px-12 py-6 lg:grid">
            <div>
              <span className="block text-sm font-semibold text-[var(--muted)]">Google Maps</span>
              <span className="tabular-nums mt-1 block text-xl font-bold text-[var(--ink)]">5.0 / 5</span>
            </div>
            <div>
              <span className="block text-sm font-semibold text-[var(--muted)]">Staff &amp; Host</span>
              <span className="tabular-nums mt-1 block text-xl font-bold text-[var(--ink)]">9.9 / 10</span>
            </div>
            <div>
              <span className="block text-sm font-semibold text-[var(--muted)]">Bikini Beach</span>
              <span className="tabular-nums mt-1 block text-xl font-bold text-[var(--ink)]">2 min walk</span>
            </div>
          </div>
        </div>
      </section>

      {/* SPLIT STAGE EDITORIAL BODY: Sticky left photographic stage + right calm column */}
      <div className="lg:grid lg:grid-cols-12">
        <aside className="hidden bg-[var(--dark)] lg:sticky lg:top-0 lg:col-span-5 lg:block lg:h-[100svh] lg:overflow-hidden">
          <img
            src="/images/veranda-palm-courtyard-fdef34.jpg"
            alt="Palm-shaded coral veranda and guest room seating at Madi Giri Guest House on Maalhos"
            width={1600}
            height={1066}
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <div
            className="absolute inset-x-0 bottom-0 p-7"
            style={{ backgroundColor: 'rgba(17, 17, 17, 0.72)' }}
          >
            <p className="m-0 text-sm text-white">
              Morning House veranda on Asaree Hingun, Maalhos · Baa Atoll UNESCO Biosphere Reserve.
            </p>
          </div>
        </aside>

        {/* Right Scrolling Editorial Column */}
        <div className="lg:col-span-7">
          <main className="px-5 pt-14 pb-20 md:px-12 md:pt-20">
            {/* Section 1 — The House & Rooms */}
            <section className="pb-16 md:pb-20" aria-labelledby="house-heading">
              <h2
                id="house-heading"
                className="display-face m-0 text-[var(--ink)]"
                style={{ fontSize: 'var(--step-head)' }}
                data-reveal
              >
                Morning House on Maalhos
              </h2>
              <p className="mt-5 max-w-[48ch] text-base leading-relaxed text-[var(--muted)]" data-reveal>
                Tucked along quiet Asaree Hingun behind a curved coral-stone wall, Madi Giri is
                hosted personally by Martin (Martheen). Guests arrive to fresh flowers on crisp
                linens, timber-beamed ceilings, open-air showers, and unhurried walks to Maalhos’
                powdery white northern beach.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <figure className="m-0" data-reveal>
                  <img
                    src="/images/twin-garden-window-baec7a.jpg"
                    alt="Bright Deluxe Twin bedroom overlooking lush garden courtyard at Madi Giri"
                    width={1600}
                    height={1067}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <figcaption className="mt-2.5 text-sm text-[var(--muted)]">
                    17 m² Deluxe Rooms · A/C, Wi-Fi, minibar, desk &amp; safe.
                  </figcaption>
                </figure>
                <figure className="m-0" data-reveal style={{ ['--delay' as string]: '80ms' }}>
                  <img
                    src="/images/open-air-bathroom-e21e3f.jpg"
                    alt="Private en-suite bathroom with open-air shower at Madi Giri Guest House"
                    width={1024}
                    height={682}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <figcaption className="mt-2.5 text-sm text-[var(--muted)]">
                    Private en-suite bathrooms with open-air island showers.
                  </figcaption>
                </figure>
              </div>
            </section>

            {/* Section 2 — ONE LIVE THING: Baa Atoll Season & Direct Stay Planner */}
            <section
              id="planner"
              className="scroll-mt-24 bg-[var(--surface)] p-6 md:p-9"
              aria-labelledby="planner-heading"
              aria-live="polite"
            >
              <h2
                id="planner-heading"
                className="display-face m-0 text-[var(--ink)]"
                style={{ fontSize: 'var(--step-head)' }}
              >
                Baa Atoll stay planner
              </h2>
              <p className="mt-3 max-w-[46ch] text-base text-[var(--muted)]">
                Choose Manta Season or Dry Sunshine, select your dining board, and message Martin
                directly to lock in your room and Dharavandhoo transfer without OTA commissions.
              </p>

              <div className="mt-6 space-y-5">
                <div>
                  <p className="m-0 text-sm font-semibold text-[var(--ink)]">Biosphere season</p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    <button
                      type="button"
                      className="btn-chip bg-white"
                      data-active={season === 'manta'}
                      onClick={() => setSeason('manta')}
                    >
                      <Icons8Icon name="fish" color={season === 'manta' ? 'ffffff' : '1a4be0'} size={16} />
                      Manta Season (May – Nov)
                    </button>
                    <button
                      type="button"
                      className="btn-chip bg-white"
                      data-active={season === 'peak'}
                      onClick={() => setSeason('peak')}
                    >
                      <Icons8Icon name="sun" color={season === 'peak' ? 'ffffff' : '1a4be0'} size={16} />
                      Dry Sunshine (Dec – Apr)
                    </button>
                  </div>
                  <p className="mt-2 mb-0 text-sm text-[var(--accent)]">{RATES[season].note}</p>
                </div>

                <div>
                  <p className="m-0 text-sm font-semibold text-[var(--ink)]">Dining plan (2 adults)</p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    <button
                      type="button"
                      className="btn-chip bg-white"
                      data-active={board === 'bb'}
                      onClick={() => setBoard('bb')}
                    >
                      Breakfast (${RATES[season].bb})
                    </button>
                    <button
                      type="button"
                      className="btn-chip bg-white"
                      data-active={board === 'hb'}
                      onClick={() => setBoard('hb')}
                    >
                      Half Board (${RATES[season].hb})
                    </button>
                    <button
                      type="button"
                      className="btn-chip bg-white"
                      data-active={board === 'fb'}
                      onClick={() => setBoard('fb')}
                    >
                      Full Board (${RATES[season].fb})
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex items-center justify-between bg-white p-4">
                    <span className="text-sm font-semibold text-[var(--muted)]">Nights</span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        aria-label="Decrease nights"
                        onClick={() => setNights((n) => Math.max(1, n - 1))}
                        className="inline-flex h-9 w-9 items-center justify-center bg-[var(--surface)] text-lg font-semibold active:scale-95"
                      >
                        −
                      </button>
                      <span className="tabular-nums min-w-[2rem] text-center font-semibold">
                        {nights}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase nights"
                        onClick={() => setNights((n) => Math.min(14, n + 1))}
                        className="inline-flex h-9 w-9 items-center justify-center bg-[var(--surface)] text-lg font-semibold active:scale-95"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 bg-white p-3">
                    <button
                      type="button"
                      className="btn-chip flex-1 whitespace-nowrap px-3 text-sm"
                      data-active={transfer === 'drv'}
                      onClick={() => setTransfer('drv')}
                    >
                      <Icons8Icon name="airplane" color={transfer === 'drv' ? 'ffffff' : '1a4be0'} size={15} />
                      Flight (DRV)
                    </button>
                    <button
                      type="button"
                      className="btn-chip flex-1 whitespace-nowrap px-3 text-sm"
                      data-active={transfer === 'speedboat'}
                      onClick={() => setTransfer('speedboat')}
                    >
                      Speedboat
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-baseline justify-between gap-4 bg-[var(--dark)] p-5 text-white">
                  <div>
                    <span className="block text-sm text-[var(--dark-muted)]">
                      {nights} nights · {boardName} (2 adults)
                    </span>
                    <span className="tabular-nums mt-1 block text-sm text-[#b8cbff]">
                      Direct perk: save ~${calc.otaSavings} vs OTA commissions
                    </span>
                  </div>
                  <span className="tabular-nums text-2xl font-semibold text-white">
                    ${calc.roomTotal} USD
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn-primary w-full">
                    <Icons8Icon name="whatsapp" color="ffffff" size={18} />
                    Send on WhatsApp
                  </a>
                  <a
                    href={mailtoHref}
                    className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 bg-white px-5 text-base font-semibold text-[var(--ink)] active:scale-95"
                  >
                    <Icons8Icon name="mail" color="111111" size={18} />
                    Email Madi Giri
                  </a>
                </div>
              </div>
            </section>

            {/* Section 3 — Hanifaru Bay & Island Excursions */}
            <section id="biosphere" className="scroll-mt-24 py-16 md:py-24" aria-labelledby="bio-heading">
              <h2
                id="bio-heading"
                className="display-face m-0 text-[var(--ink)]"
                style={{ fontSize: 'var(--step-head)' }}
                data-reveal
              >
                Hanifaru Bay &amp; reefs
              </h2>
              <div className="mt-8 flex flex-col gap-7">
                {EXPERIENCES.map(([name, windowLabel, desc], idx) => (
                  <div key={name} data-reveal style={{ ['--delay' as string]: `${idx * 55}ms` }}>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-xl font-semibold text-[var(--ink)]">{name}</span>
                      <span className="shrink-0 text-sm font-semibold text-[var(--accent)]">
                        {windowLabel}
                      </span>
                    </div>
                    <p className="mt-1.5 mb-0 max-w-[50ch] text-base text-[var(--muted)]">{desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 4 — Guest Voices */}
            <section className="bg-[var(--surface)] p-7 md:p-9" aria-labelledby="voices-heading">
              <h2
                id="voices-heading"
                className="display-face m-0 text-[var(--ink)]"
                style={{ fontSize: 'var(--step-head)' }}
              >
                Guest notes
              </h2>
              <blockquote className="mt-6 mb-0 text-xl leading-relaxed text-[var(--ink)]">
                “We had a fantastic week at Martin’s guesthouse. Everything met our expectations
                and we got to see manta rays and a whale shark.”
              </blockquote>
              <p className="mt-3 text-sm font-semibold text-[var(--accent)]">
                Sebastian Kowzan · Google Maps (5 / 5)
              </p>

              <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <figure className="m-0 bg-white p-5">
                  <blockquote className="m-0 text-base text-[var(--ink)]">
                    “The bikini beach, just a 2-minute walk from the hotel, was so convenient and
                    the water color was breathtaking.”
                  </blockquote>
                  <figcaption className="mt-3 text-sm text-[var(--muted)]">Yaya · Google Maps</figcaption>
                </figure>
                <figure className="m-0 bg-white p-5">
                  <blockquote className="m-0 text-base text-[var(--ink)]">
                    “Martin is the best host anyone can wish for. He welcomed us warmly and took
                    care of every wish.”
                  </blockquote>
                  <figcaption className="mt-3 text-sm text-[var(--muted)]">
                    Claudia · Booking.com
                  </figcaption>
                </figure>
              </div>
            </section>

            {/* Section 5 — FAQ */}
            <section id="faq" className="scroll-mt-24 pt-16 md:pt-24" aria-labelledby="faq-heading">
              <h2
                id="faq-heading"
                className="display-face m-0 text-[var(--ink)]"
                style={{ fontSize: 'var(--step-head)' }}
              >
                Reaching Maalhos
              </h2>
              <div className="mt-8 flex flex-col gap-6">
                {FAQS.map((item, idx) => (
                  <details key={item.q} open={idx === 0}>
                    <summary className="flex min-h-[44px] items-center justify-between gap-4 text-lg font-semibold text-[var(--ink)]">
                      <span>{item.q}</span>
                      <ChevronDown className="faq-chev h-5 w-5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                    </summary>
                    <p className="mt-3 mb-0 max-w-[54ch] text-base leading-relaxed text-[var(--muted)]">
                      {item.a}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          </main>
        </div>
      </div>

      {/* FULL-WIDTH BREAK SECTION: Baa Atoll Lagoon & Evening Dining Panorama */}
      <section className="w-full bg-[var(--surface)] px-5 py-20 md:px-14 md:py-28" aria-labelledby="lagoon-heading">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <h2
              id="lagoon-heading"
              className="display-face m-0 text-[var(--ink)]"
              style={{ fontSize: 'var(--step-head)' }}
            >
              Life in Baa Atoll
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="m-0 max-w-[46ch] text-base text-[var(--muted)]">
              Quiet palm lanes, clear shallow turquoise waters, and candlelit dinners after a day
              in the UNESCO Biosphere Reserve.
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12">
          <img
            src="/images/baa-atoll-lagoon-a24ea5.jpg"
            alt="Wide panoramic turquoise Baa Atoll lagoon near Maalhos Island"
            width={1600}
            height={720}
            loading="lazy"
            className="aspect-[16/9] w-full object-cover md:col-span-7 md:aspect-auto md:h-[380px]"
          />
          <img
            src="/images/restaurant-evening-130d9d.jpg"
            alt="Evening dining room at Madi Giri Guest House illuminated with warm lights"
            width={1024}
            height={768}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover md:col-span-5 md:aspect-auto md:h-[380px]"
          />
        </div>
      </section>

      {/* Inverted Black Footer */}
      <footer className="bg-[var(--dark)] px-5 pt-20 pb-10 text-white md:px-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="display-face m-0 text-white" style={{ fontSize: 'var(--step-head)' }}>
              Madi Giri Guest House
            </p>
            <p className="mt-4 mb-0 flex items-start gap-2.5 max-w-[48ch] text-base text-[var(--dark-muted)]">
              <Icons8Icon name="location" color="b8cbff" size={16} className="mt-1" />
              <span>
                {PROPERTY.address}
                <br />
                {PROPERTY.landmark}
              </span>
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn-primary">
              <Icons8Icon name="whatsapp" color="ffffff" size={18} />
              WhatsApp {PROPERTY.whatsappDisplay}
            </a>
            <a
              href={mailtoHref}
              className="inline-flex min-h-[50px] items-center gap-2 bg-[var(--dark-surface)] px-5 text-base font-semibold text-white"
            >
              <Icons8Icon name="mail" color="ffffff" size={18} />
              {PROPERTY.email}
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 text-sm text-[var(--dark-muted)]">
          <span>
            © 2026 Madi Giri Guest House · Maalhos, Baa Atoll, Maldives ·{' '}
            <a href="https://icons8.com" target="_blank" rel="noreferrer" className="underline hover:text-white">
              Icons by Icons8
            </a>
          </span>
          <div className="flex gap-6 text-white">
            <a href={PROPERTY.instagram} target="_blank" rel="noreferrer">
              Instagram @madigiri.mv
            </a>
            <a href={PROPERTY.facebook} target="_blank" rel="noreferrer">
              Facebook
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
