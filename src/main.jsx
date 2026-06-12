import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const phone = '+32 472 32 73 38';
const email = 'contact@gs-electrics.com';
const region = 'Leuven en omstreken';
const vatNumber = 'BE 1033.798.284';

const workFlow = [
  {
    title: 'Nieuwbouw & renovatie',
    text: 'Een volledige elektrische installatie voor uw nieuwe woning of een grondige vernieuwing bij renovatie.',
  },
  {
    title: 'Zekeringkasten',
    text: 'Plaatsen, vernieuwen en uitbreiden van verdeelborden met een overzichtelijke en veilige opbouw.',
  },
  {
    title: 'Verlichting & aansluitpunten',
    text: 'Stopcontacten, schakelaars en binnen- of buitenverlichting op de juiste plaats in uw woning.',
  },
  {
    title: 'Domotica',
    text: 'Slimme bediening van verlichting, verwarming en andere technieken voor meer wooncomfort.',
  },
  {
    title: 'Zonnepanelen',
    text: 'Elektrische voorbereiding en aansluiting van zonnepanelen voor uw woning.',
  },
  {
    title: 'Laadpalen',
    text: 'Een laadpunt thuis, correct afgestemd op uw elektrische installatie en verbruik.',
  },
];

const strengths = [
  'Nieuwbouw',
  'Verbouwingen',
  'Domotica',
  'Laadpalen',
];

const heroHighlights = [
  'Nieuwbouw en renovatie',
  'Verlichting en domotica',
  'Zonnepanelen en laadpalen',
];

const reasons = [
  'Persoonlijk advies voor uw woning',
  'Technisch correcte en verzorgde uitvoering',
  'Duidelijke afspraken over planning en aanpak',
  'Eén aanspreekpunt van voorbereiding tot afwerking',
];

const audiences = [
  {
    title: 'Bouwen of renoveren',
    text: 'Een nieuwe installatie, vernieuwing van oude elektriciteit of extra aansluitpunten tijdens uw verbouwing.',
  },
  {
    title: 'Meer wooncomfort',
    text: 'Doordachte verlichting, extra stopcontacten en slimme bediening met domotica.',
  },
  {
    title: 'Energie thuis',
    text: 'Voorbereiding en aansluiting van zonnepanelen, laadpalen en slim energiebeheer.',
  },
];

const steps = [
  {
    title: 'Uw vraag bespreken',
    text: 'We luisteren naar uw plannen en bekijken wat technisch nodig is in de woning.',
  },
  {
    title: 'Duidelijke aanpak',
    text: 'U weet wat er gebeurt, wanneer het kan en wat er nodig is.',
  },
  {
    title: 'Net uitgevoerd',
    text: 'De installatie wordt technisch correct en verzorgd afgewerkt.',
  },
];

const projects = [
  {
    title: 'Totaalrenovatie landbouwgebouw',
    text: 'Voor dit gebouw verzorgden we de elektrische voorbereiding van een nieuwe verdieping met stockage en werkplaats. De leidingen en kabeltrajecten werden vooraf geïntegreerd, terwijl de ruimte eronder bestemd bleef voor paddenstoelenteelt.',
    image: '/project-renovatie-overzicht.jpg',
  },
];

function Logo({ className = 'h-14 w-auto', markClassName = 'h-14 w-14 text-xl' }) {
  const [hasImage, setHasImage] = useState(true);

  if (!hasImage) {
    return (
      <span className={`${markClassName} inline-flex shrink-0 items-center justify-center rounded-xl bg-white font-black text-navy shadow-lg`}>
        GS
      </span>
    );
  }

  return (
    <img
      src="/logo.png"
      alt="G.S. Electrics logo"
      className={`${className} object-contain`}
      onError={() => setHasImage(false)}
    />
  );
}

function ProjectPlaceholder({ title }) {
  return (
    <div className="relative aspect-[4/3] overflow-hidden bg-slate-950 p-6 text-white">
      <div className="absolute left-0 top-0 h-full w-2 bg-yellow" />
      <div className="grid h-full content-between">
        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-yellow text-2xl font-black text-navy">
          GS
        </div>
        <div>
          <p className="mb-3 text-xs font-black uppercase tracking-[0.2em] text-yellow">Projectfoto volgt</p>
          <h3 className="text-2xl font-black uppercase leading-tight">{title}</h3>
        </div>
      </div>
    </div>
  );
}

function ProjectVisual({ project }) {
  const [hasImage, setHasImage] = useState(Boolean(project.image));

  if (project.image && hasImage) {
    return (
      <img
        src={project.image}
        alt={project.title}
        className="aspect-[4/3] w-full object-cover"
        onError={() => setHasImage(false)}
      />
    );
  }

  return <ProjectPlaceholder title={project.title} />;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const cleanPhone = phone.replaceAll(' ', '');
  const whatsappPhone = cleanPhone.replace('+', '');
  const whatsappMessage = encodeURIComponent('Hallo G.S. Electrics, ik heb een vraag over elektriciteitswerken in mijn woning.');
  const whatsappHref = `https://wa.me/${whatsappPhone}?text=${whatsappMessage}`;
  return (
    <div className="min-h-screen bg-white text-slate-950">
      <header className="absolute left-0 right-0 top-0 z-20 px-5 py-5 sm:px-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <a href="#home" className="flex items-center gap-3" aria-label="G.S. Electrics startpagina">
            <Logo className="h-14 w-auto max-w-[190px] rounded-xl bg-white p-2 shadow-lg md:h-16 md:max-w-[220px]" markClassName="h-14 w-14 text-xl md:h-16 md:w-16" />
          </a>

          <nav className="hidden items-center gap-8 text-sm font-black uppercase tracking-wide text-white md:flex" aria-label="Hoofdnavigatie">
            <a href="#diensten" className="transition hover:text-yellow">Diensten</a>
            <a href="#over" className="transition hover:text-yellow">Over ons</a>
            <a href="#projecten" className="transition hover:text-yellow">Projecten</a>
            <a href="#werkwijze" className="transition hover:text-yellow">Werkwijze</a>
            <a href="#contact" className="transition hover:text-yellow">Contact</a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${cleanPhone}`}
              className="hidden h-12 items-center justify-center rounded-xl bg-yellow px-5 text-sm font-black text-navy shadow-lg shadow-yellow/20 transition hover:bg-yellow-soft sm:inline-flex md:px-6"
            >
              Bel ons
            </a>
            <button
              type="button"
              className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/20 text-white md:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label="Menu openen"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="menu-lines" aria-hidden="true" />
            </button>
          </div>
        </div>

        {menuOpen && (
          <div id="mobile-menu" className="mx-auto mt-4 max-w-7xl rounded-2xl border border-white/10 bg-slate-950/95 p-4 text-white shadow-2xl md:hidden">
            <nav className="grid gap-2 text-sm font-black uppercase tracking-wide" aria-label="Mobiele navigatie">
              {[
                ['Diensten', '#diensten'],
                ['Over ons', '#over'],
                ['Projecten', '#projecten'],
                ['Werkwijze', '#werkwijze'],
                ['Contact', '#contact'],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="rounded-xl px-4 py-3 transition hover:bg-white/10 hover:text-yellow"
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </a>
              ))}
              <a
                href={`tel:${cleanPhone}`}
                className="mt-2 inline-flex h-12 items-center justify-center rounded-xl bg-yellow px-5 font-black text-navy"
                onClick={() => setMenuOpen(false)}
              >
                Bel ons
              </a>
            </nav>
          </div>
        )}
      </header>

      <main>
        <section id="home" className="relative overflow-hidden bg-slate-950 px-5 pb-20 pt-36 text-white sm:px-6 md:pb-28 md:pt-44">
          <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(2,6,23,1)_0%,rgba(15,23,42,0.98)_48%,rgba(2,6,23,1)_100%)]" />
          <div className="absolute inset-y-0 right-0 hidden w-[46%] origin-top-right skew-x-[-12deg] bg-slate-900/70 md:block" />
          <div className="absolute bottom-0 left-0 h-1 w-full bg-yellow" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="mb-4 text-sm font-black uppercase tracking-[0.18em] text-yellow sm:text-base">
                G.S. Electrics
              </p>

              <h1 className="hero-title mb-7 max-w-4xl text-4xl font-black uppercase leading-[1.02] tracking-normal sm:text-5xl md:text-6xl lg:text-7xl">
                Elektriciteitswerken met oog voor detail
              </h1>

              <p className="mb-9 max-w-2xl text-lg leading-relaxed text-slate-300 md:text-xl">
                Betrouwbare elektriciteitswerken voor uw woning. Van nieuwbouw en renovatie
                tot verlichting, domotica, zonnepanelen en laadpalen.
              </p>

              <div className="mb-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#contact"
                  className="inline-flex h-14 items-center justify-center rounded-xl bg-yellow px-7 text-sm font-black uppercase text-navy shadow-lg shadow-yellow/20 transition hover:bg-yellow-soft"
                >
                  Contact opnemen
                </a>

                <a
                  href={`tel:${cleanPhone}`}
                  className="inline-flex h-14 items-center justify-center rounded-xl border border-yellow/60 px-7 text-sm font-black uppercase transition hover:bg-yellow/10"
                >
                  Bel ons
                </a>
              </div>

              <div className="grid max-w-3xl grid-cols-2 gap-4 md:grid-cols-4">
                {strengths.map((item) => (
                  <div key={item} className="border-l border-yellow/70 pl-4">
                    <p className="text-sm font-black uppercase leading-snug">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative flex justify-center md:justify-end">
              <div className="relative w-full max-w-xl rounded-3xl border border-white/10 bg-white/5 p-7 shadow-2xl backdrop-blur-sm md:p-10">
                <div className="absolute -left-4 top-10 hidden h-64 w-2 skew-x-[-14deg] rounded-full bg-yellow md:block" />
                <p className="mb-4 text-sm font-black uppercase tracking-[0.18em] text-yellow">Projecten op maat</p>
                <h2 className="text-3xl font-black uppercase leading-tight md:text-4xl">
                  Van eerste kabel tot nette afwerking.
                </h2>
                <p className="mt-5 leading-relaxed text-slate-300">
                  We denken mee over een elektrische installatie die past bij uw woning,
                  uw dagelijks gebruik en uw plannen voor de toekomst.
                </p>

                <div className="mt-8 grid gap-4">
                  {heroHighlights.map((item) => (
                    <div key={item} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-yellow text-sm font-black text-navy">+</span>
                      <p className="font-bold text-slate-100">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-200 bg-slate-100 px-5 py-16 sm:px-6 md:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 max-w-3xl">
              <p className="mb-3 text-sm font-black uppercase tracking-[0.2em] text-yellow-dark">Diensten</p>
              <h2 className="text-3xl font-black uppercase md:text-5xl">Elektriciteit voor uw woning</h2>
              <p className="mt-5 text-lg leading-relaxed text-slate-600">
                Van een kleine aanpassing tot een volledige installatie: we zorgen voor een oplossing
                die technisch klopt en prettig werkt in het dagelijks leven.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {audiences.map((audience, index) => (
                <article key={audience.title} className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                  <div className="absolute left-0 top-0 h-1 w-full bg-yellow" />
                  <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-full bg-navy text-sm font-black text-yellow">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                  <h3 className="mb-3 text-xl font-black uppercase text-navy">{audience.title}</h3>
                  <p className="leading-relaxed text-slate-600">{audience.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="diensten" className="bg-slate-950 px-5 py-20 text-white sm:px-6 md:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 max-w-3xl">
              <p className="mb-3 text-sm font-black uppercase tracking-[0.2em] text-yellow">Wat we doen</p>
              <h2 className="text-4xl font-black uppercase md:text-5xl">Alles voor een moderne elektrische woning</h2>
              <p className="mt-5 text-lg leading-relaxed text-slate-300">
                Nieuwe installatie, renovatie of uitbreiding: we brengen elektriciteit,
                wooncomfort en energieoplossingen samen.
              </p>
            </div>

            <div className="grid gap-4">
              {workFlow.map((item, index) => (
                <article key={item.title} className="grid gap-5 rounded-2xl border border-white/10 bg-white/5 p-6 md:grid-cols-[7rem_0.8fr_1.2fr] md:items-center">
                  <div className="text-4xl font-black text-yellow">{String(index + 1).padStart(2, '0')}</div>
                  <h3 className="text-xl font-black uppercase">{item.title}</h3>
                  <p className="leading-relaxed text-slate-300">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="over" className="border-y border-yellow/30 bg-[#fff9e8] px-5 py-20 sm:px-6 md:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
            <div>
              <p className="mb-3 text-sm font-black uppercase tracking-[0.2em] text-yellow-dark">Over G.S. Electrics</p>
              <h2 className="mb-6 text-4xl font-black uppercase md:text-5xl">Technisch sterk, praktisch ingesteld.</h2>
              <p className="mb-6 text-lg leading-relaxed text-slate-700">
                We combineren een sterke technische achtergrond met praktische ervaring in elektrotechniek,
                bekabeling, foutzoeken en nauwkeurig installatiewerk.
              </p>
              <p className="text-lg leading-relaxed text-slate-700">
                We begeleiden particuliere klanten bij nieuwbouw, verbouwingen en gerichte aanpassingen
                aan hun woning, met duidelijke afspraken en aandacht voor een verzorgde afwerking.
              </p>
            </div>

            <div className="relative overflow-hidden rounded-3xl bg-slate-950 p-8 text-white shadow-2xl">
              <Logo className="relative mb-8 h-24 w-auto" markClassName="relative mb-8 h-20 w-20 text-3xl" />
              <h3 className="relative mb-6 text-2xl font-black uppercase">Waarom samenwerken?</h3>
              <div className="relative space-y-4">
                {reasons.map((item) => (
                  <div key={item} className="flex items-start gap-4">
                    <span className="font-black text-yellow" aria-hidden="true">+</span>
                    <p className="text-slate-300">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="projecten" className="bg-slate-100 px-5 py-20 sm:px-6 md:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 max-w-3xl">
              <p className="mb-3 text-sm font-black uppercase tracking-[0.2em] text-yellow-dark">Projecten</p>
              <h2 className="text-4xl font-black uppercase md:text-5xl">Werk in uitvoering en afwerking</h2>
              <p className="mt-5 text-lg leading-relaxed text-slate-600">
                Enkele beelden van projecten geven bezoekers snel vertrouwen in de manier van werken:
                ordelijk, technisch correct en verzorgd afgewerkt.
              </p>
            </div>

            {projects.map((project) => (
              <article key={project.title} className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5 md:grid-cols-[1.35fr_0.65fr]">
                <ProjectVisual project={project} />
                <div className="flex flex-col justify-center p-7 md:p-10">
                  <p className="mb-3 text-sm font-black uppercase tracking-[0.18em] text-yellow-dark">Uitgevoerd project</p>
                  <h3 className="mb-4 text-2xl font-black uppercase text-navy md:text-3xl">{project.title}</h3>
                  <p className="leading-relaxed text-slate-600">{project.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="werkwijze" className="bg-white px-5 py-20 sm:px-6 md:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 max-w-3xl">
              <p className="mb-3 text-sm font-black uppercase tracking-[0.2em] text-yellow-dark">Werkwijze</p>
              <h2 className="text-4xl font-black uppercase md:text-5xl">Rustig, duidelijk en correct uitgevoerd</h2>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {steps.map((step, index) => (
                <article key={step.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-7 shadow-sm">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-navy text-sm font-black text-yellow">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                  <h3 className="mb-3 text-xl font-black uppercase text-navy">{step.title}</h3>
                  <p className="leading-relaxed text-slate-600">{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-yellow px-5 py-14 sm:px-6">
          <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 overflow-hidden p-3 text-navy md:flex-row md:items-center">
            <div className="flex items-center gap-5">
              <Logo className="hidden h-16 w-auto rounded-xl bg-white p-2 md:block" markClassName="hidden h-16 w-16 text-2xl md:inline-flex" />
              <div>
                <h2 className="mb-2 text-3xl font-black uppercase">Een project of vraag?</h2>
                <p className="text-navy/75">Vertel ons wat u in uw woning wilt vernieuwen, uitbreiden of slimmer maken.</p>
              </div>
            </div>
            <a
              href="#contact"
              className="inline-flex h-14 items-center justify-center whitespace-nowrap rounded-xl bg-navy px-7 text-sm font-black uppercase text-white transition hover:bg-slate-800"
            >
              Contact opnemen
            </a>
          </div>
        </section>

        <section id="contact" className="bg-slate-950 px-5 py-20 text-white sm:px-6 md:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <Logo className="mx-auto mb-8 h-24 w-auto" markClassName="mx-auto mb-8 h-20 w-20 text-3xl" />
              <h2 className="mb-4 text-4xl font-black uppercase md:text-5xl">Contact</h2>
              <p className="text-slate-300">Bereikbaar voor werken in regio {region}.</p>
            </div>

            <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
              <div className="grid gap-6">
                <a href={`tel:${cleanPhone}`} className="rounded-2xl border border-white/10 bg-white/5 p-8 transition hover:border-yellow">
                  <h3 className="mb-3 text-xl font-black uppercase text-yellow">Telefoon</h3>
                  <p className="text-slate-300">{phone}</p>
                </a>

                <a href={whatsappHref} target="_blank" rel="noreferrer" className="rounded-2xl border border-white/10 bg-white/5 p-8 transition hover:border-yellow">
                  <h3 className="mb-3 text-xl font-black uppercase text-yellow">WhatsApp</h3>
                  <p className="text-slate-300">Stuur ons rechtstreeks een bericht</p>
                </a>

                <a href={`mailto:${email}`} className="rounded-2xl border border-white/10 bg-white/5 p-8 transition hover:border-yellow">
                  <h3 className="mb-3 text-xl font-black uppercase text-yellow">E-mail</h3>
                  <p className="break-words text-slate-300">{email}</p>
                </a>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
                  <h3 className="mb-3 text-xl font-black uppercase text-yellow">Regio</h3>
                  <p className="text-slate-300">{region}</p>
                </div>
              </div>

              <div className="flex flex-col justify-center rounded-3xl border border-white/10 bg-white/5 p-8 sm:p-10">
                <p className="mb-3 text-sm font-black uppercase tracking-[0.18em] text-yellow">Uw project bespreken</p>
                <h3 className="text-3xl font-black uppercase">Neem rechtstreeks contact op</h3>
                <p className="mt-5 max-w-xl leading-relaxed text-slate-300">
                  Vertel ons kort welke elektrische werken u plant. We bekijken graag samen wat er nodig is.
                </p>
                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <a href={`tel:${cleanPhone}`} className="inline-flex h-14 items-center justify-center rounded-xl bg-yellow px-7 text-sm font-black uppercase text-navy transition hover:bg-yellow-soft">
                    Bel ons
                  </a>
                  <a href={whatsappHref} target="_blank" rel="noreferrer" className="inline-flex h-14 items-center justify-center rounded-xl border border-yellow px-7 text-sm font-black uppercase text-yellow transition hover:bg-yellow/10">
                    WhatsApp
                  </a>
                  <a href={`mailto:${email}`} className="inline-flex h-14 items-center justify-center rounded-xl border border-white/20 px-7 text-sm font-black uppercase text-white transition hover:border-yellow hover:text-yellow">
                    E-mail sturen
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 text-sm text-slate-400 md:flex-row">
              <div className="grid gap-1">
                <p>© 2026 G.S. Electrics</p>
                <p>BTW {vatNumber}</p>
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                <button className="text-left transition hover:text-yellow" type="button" onClick={() => setPrivacyOpen(true)}>
                  Privacy
                </button>
                <a className="transition hover:text-yellow" href={`mailto:${email}`}>{email}</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {privacyOpen && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center bg-slate-950/75 p-4 sm:items-center" role="dialog" aria-modal="true" aria-labelledby="privacy-title" onClick={() => setPrivacyOpen(false)}>
          <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8" onClick={(event) => event.stopPropagation()}>
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="mb-2 text-sm font-black uppercase tracking-[0.18em] text-yellow-dark">G.S. Electrics</p>
                <h2 id="privacy-title" className="text-3xl font-black uppercase text-navy">Privacyverklaring</h2>
              </div>
              <button className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xl font-bold text-navy transition hover:bg-slate-200" type="button" aria-label="Privacyverklaring sluiten" onClick={() => setPrivacyOpen(false)}>
                ×
              </button>
            </div>

            <div className="mt-7 space-y-6 leading-relaxed text-slate-700">
              <div>
                <h3 className="mb-2 font-black uppercase text-navy">Contactgegevens</h3>
                <p>G.S. Electrics, BTW {vatNumber}, is verantwoordelijk voor de verwerking van persoonsgegevens die u via telefoon of e-mail verstrekt.</p>
              </div>
              <div>
                <h3 className="mb-2 font-black uppercase text-navy">Gebruik van uw gegevens</h3>
                <p>Wij gebruiken uw naam, telefoonnummer, e-mailadres en projectinformatie uitsluitend om uw vraag te beantwoorden, een offerte te bespreken en eventuele werken uit te voeren.</p>
              </div>
              <div>
                <h3 className="mb-2 font-black uppercase text-navy">Bewaring en delen</h3>
                <p>Uw gegevens worden niet verkocht en alleen gedeeld wanneer dat noodzakelijk is voor de uitvoering van de werken of wettelijk verplicht is. Ze worden niet langer bewaard dan nodig.</p>
              </div>
              <div>
                <h3 className="mb-2 font-black uppercase text-navy">Cookies</h3>
                <p>Deze website gebruikt momenteel geen analytische, advertentie- of trackingcookies.</p>
              </div>
              <div>
                <h3 className="mb-2 font-black uppercase text-navy">Uw rechten</h3>
                <p>U kunt vragen om uw persoonsgegevens in te zien, te verbeteren of te verwijderen via <a className="font-bold text-navy underline decoration-yellow decoration-2 underline-offset-4" href={`mailto:${email}`}>{email}</a>.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <a
        href={whatsappHref}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 z-50 inline-flex h-14 items-center justify-center rounded-xl bg-[#25D366] px-5 text-sm font-black text-slate-950 shadow-xl transition hover:bg-[#20bd5a]"
        aria-label="Stuur G.S. Electrics een bericht via WhatsApp"
      >
        WhatsApp
      </a>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
