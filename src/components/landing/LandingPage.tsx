import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Languages, Menu, Moon, Sun, X } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Lang, LandingCopy } from '../../content/i18n';

gsap.registerPlugin(ScrollTrigger);

type ThemeMode = 'light' | 'dark';

interface LandingPageProps {
  lang: Lang;
  altLangHref: string;
  copy: LandingCopy;
}

interface MagneticButtonProps {
  href: string;
  label: string;
  accent?: boolean;
  className?: string;
  onClick?: () => void;
}

const MagneticButton = ({ href, label, accent = true, className = '', onClick }: MagneticButtonProps) => {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`magnetic-btn group ${
        accent
          ? 'border-accent bg-accent text-black'
          : 'border-text/20 bg-paper text-text dark:border-paper/20 dark:bg-surface dark:text-paper'
      } ${className}`}
    >
      <span className={`slide-bg ${accent ? 'bg-dark' : 'bg-accent'}`} />
      <span
        className={`relative z-10 flex items-center gap-2 ${
          accent ? 'text-black group-hover:text-paper' : 'group-hover:text-dark'
        }`}
      >
        {label}
        <ArrowUpRight size={15} strokeWidth={2.2} />
      </span>
    </a>
  );
};

const HeroSection = ({ copy }: { copy: LandingCopy }) => {
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-reveal',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          stagger: 0.08,
          delay: 0.16
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" ref={heroRef} className="relative min-h-[100dvh] overflow-hidden rounded-b-[3rem] border-b border-text/15">
      <img src={copy.hero.imageUrl} alt={copy.hero.imageAlt} className="absolute inset-0 h-full w-full object-cover" loading="eager" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/[0.56] to-paper/[0.42]" />
      <div className="section-shell relative z-10 flex min-h-[100dvh] items-end pb-20 pt-32 sm:pb-24 lg:pb-28">
        <div className="max-w-[760px] text-paper">
          <p className="hero-reveal mb-5 inline-flex rounded-full border border-paper/[0.35] bg-black/[0.35] px-4 py-2 font-mono text-[0.69rem] uppercase tracking-[0.25em] text-paper/[0.85]">
            {copy.hero.badge}
          </p>
          <h1 className="mb-6 leading-[0.9] tracking-tight">
            <span className="hero-reveal block text-[clamp(1.85rem,4.6vw,3.8rem)] font-bold uppercase">{copy.hero.verb}</span>
            <span className="hero-reveal block font-serif text-[clamp(3.8rem,15vw,11rem)] italic">{copy.hero.noun}</span>
          </h1>
          <p className="hero-reveal mb-8 max-w-[600px] text-base text-paper/[0.86] sm:text-lg">{copy.hero.subtitle}</p>
          <div className="hero-reveal">
            <MagneticButton href="#contact" label={copy.hero.cta} className="text-[0.78rem] uppercase tracking-[0.14em] sm:text-sm" />
          </div>
        </div>
      </div>
    </section>
  );
};

const FeaturesSection = ({ copy, servicesId, securityId }: { copy: LandingCopy; servicesId: string; securityId: string }) => {
  const featuresRef = useRef<HTMLElement | null>(null);
  const shufflerRef = useRef<HTMLDivElement | null>(null);
  const telemetryRef = useRef<HTMLDivElement | null>(null);
  const schedulerRef = useRef<HTMLDivElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const saveRef = useRef<HTMLButtonElement | null>(null);
  const dayRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const [stack, setStack] = useState([...copy.features.cards[0].labels]);
  const [feedLines, setFeedLines] = useState<string[]>([]);
  const [typingLine, setTypingLine] = useState('');
  const [activeDays, setActiveDays] = useState<number[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.feature-card',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: featuresRef.current,
            start: 'top 72%'
          }
        }
      );

      let isActive = true;
      const rotateCards = () => {
        if (!isActive) {
          return;
        }

        setStack((prev) => {
          const next = [...prev];
          const last = next.pop();
          if (last) {
            next.unshift(last);
          }
          return next;
        });

        gsap.delayedCall(3, rotateCards);
      };

      gsap.delayedCall(3, rotateCards);

      let messageIndex = 0;
      let charIndex = 0;
      const messages = copy.features.cards[1].feedMessages;

      const typeFeed = () => {
        if (!isActive) {
          return;
        }

        const currentMessage = messages[messageIndex];

        if (charIndex <= currentMessage.length) {
          setTypingLine(currentMessage.slice(0, charIndex));
          charIndex += 1;
          gsap.delayedCall(0.042, typeFeed);
          return;
        }

        setFeedLines((prev) => [...prev.slice(-2), currentMessage]);
        setTypingLine('');
        charIndex = 0;
        messageIndex = (messageIndex + 1) % messages.length;
        gsap.delayedCall(0.72, typeFeed);
      };

      gsap.delayedCall(0.4, typeFeed);

      gsap.to('.feed-cursor', {
        opacity: 0,
        duration: 0.85,
        repeat: -1,
        yoyo: true,
        ease: 'none'
      });

      const board = schedulerRef.current;
      const cursor = cursorRef.current;
      const saveButton = saveRef.current;

      if (board && cursor && saveButton) {
        const getTargetPosition = (target: HTMLElement) => {
          const boardRect = board.getBoundingClientRect();
          const targetRect = target.getBoundingClientRect();
          return {
            x: targetRect.left - boardRect.left + targetRect.width * 0.32,
            y: targetRect.top - boardRect.top + targetRect.height * 0.32
          };
        };

        const sequence = [1, 3, 4];

        const tl = gsap.timeline({
          repeat: -1,
          repeatDelay: 0.9,
          defaults: { ease: 'power2.inOut' }
        });

        tl.set(cursor, { autoAlpha: 0, x: -30, y: -24 })
          .call(() => setActiveDays([]))
          .to(cursor, { autoAlpha: 1, duration: 0.3 });

        sequence.forEach((index) => {
          const day = dayRefs.current[index];
          if (!day) {
            return;
          }

          tl.to(cursor, {
            duration: 0.62,
            x: () => getTargetPosition(day).x,
            y: () => getTargetPosition(day).y
          })
            .to(
              day,
              {
                scale: 0.95,
                duration: 0.12,
                repeat: 1,
                yoyo: true,
                onStart: () =>
                  setActiveDays((prev) => {
                    if (prev.includes(index)) {
                      return prev;
                    }
                    return [...prev, index];
                  })
              },
              '>-0.02'
            )
            .to(day, { scale: 1, duration: 0.01 });
        });

        tl.to(cursor, {
          duration: 0.65,
          x: () => getTargetPosition(saveButton).x,
          y: () => getTargetPosition(saveButton).y
        })
          .to(
            saveButton,
            {
              scale: 0.95,
              duration: 0.14,
              repeat: 1,
              yoyo: true
            },
            '>-0.02'
          )
          .to(cursor, { autoAlpha: 0, duration: 0.36 });
      }

      return () => {
        isActive = false;
      };
    }, featuresRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id={servicesId} ref={featuresRef} className="section-shell py-20 sm:py-24 lg:py-28">
      <div id={securityId} className="relative -top-28 h-0 w-0" aria-hidden="true" />
      <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-muted">{copy.features.sectionTag}</p>
      <h2 className="mb-12 max-w-[820px] text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
        {copy.features.title}
      </h2>

      <div className="grid gap-6 lg:grid-cols-3">
        <article className="feature-card brutal-panel p-6 sm:p-8">
          <h3 className="mb-3 text-2xl font-bold tracking-tight">{copy.features.cards[0].title}</h3>
          <p className="mb-6 text-sm text-muted">{copy.features.cards[0].description}</p>
          <div ref={shufflerRef} className="relative h-52">
            {stack.map((label, index) => (
              <div
                key={label}
                className="absolute left-0 right-0 rounded-[1.3rem] border border-text/15 bg-bg px-4 py-4 font-mono text-sm shadow-md transition-all duration-700 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)]"
                style={{
                  transform: `translateY(${index * 20}px) scale(${1 - index * 0.05})`,
                  opacity: 1 - index * 0.2,
                  zIndex: 10 - index
                }}
              >
                <p className="text-xs uppercase tracking-[0.2em] text-muted">Diagnostic Node {index + 1}</p>
                <p className="mt-2 text-base font-bold tracking-tight">{label}</p>
              </div>
            ))}
          </div>
        </article>

        <article className="feature-card brutal-panel p-6 sm:p-8">
          <h3 className="mb-3 text-2xl font-bold tracking-tight">{copy.features.cards[1].title}</h3>
          <p className="mb-5 text-sm text-muted">{copy.features.cards[1].description}</p>
          <div ref={telemetryRef} className="rounded-[1.6rem] border border-text/20 bg-dark p-5 text-paper">
            <div className="mb-4 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full border border-paper/20 bg-paper/5 px-3 py-1 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-paper/80">
                <span className="pulse-dot inline-block h-2.5 w-2.5 rounded-full bg-accent" />
                {copy.features.cards[1].feedLabel}
              </span>
            </div>
            <pre className="min-h-[160px] whitespace-pre-wrap break-words font-mono text-xs text-paper/80 sm:text-sm">
              {feedLines.map((line) => `${line}\n`)}
              {typingLine}
              <span className="feed-cursor text-accent">|</span>
            </pre>
          </div>
        </article>

        <article className="feature-card brutal-panel p-6 sm:p-8">
          <h3 className="mb-3 text-2xl font-bold tracking-tight">{copy.features.cards[2].title}</h3>
          <p className="mb-5 text-sm text-muted">{copy.features.cards[2].description}</p>
          <div ref={schedulerRef} className="relative rounded-[1.6rem] border border-text/15 bg-bg p-5">
            <div ref={cursorRef} className="pointer-events-none absolute z-20 text-accent" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 2L22 11L14 13L12 21L5 2Z" fill="currentColor" />
              </svg>
            </div>

            <div className="mb-4 grid grid-cols-7 gap-2">
              {copy.features.cards[2].days.map((day, index) => (
                <button
                  key={`${day}-${index}`}
                  ref={(el) => {
                    dayRefs.current[index] = el;
                  }}
                  type="button"
                  className={`rounded-[0.95rem] border px-0 py-2 font-mono text-xs transition-all duration-200 ${
                    activeDays.includes(index)
                      ? 'border-accent bg-accent text-black'
                      : 'border-text/15 bg-surface text-text dark:border-paper/25 dark:bg-dark dark:text-paper'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>

            <div className="mb-5 flex flex-wrap gap-2">
              {copy.features.cards[2].labels.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-text/[0.18] bg-paper/50 px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.17em] text-muted dark:bg-dark"
                >
                  {item}
                </span>
              ))}
            </div>

            <button
              ref={saveRef}
              type="button"
              className="w-full rounded-[1.1rem] border border-accent/30 bg-accent px-4 py-3 font-mono text-xs uppercase tracking-[0.16em] text-black"
            >
              {copy.features.cards[2].saveLabel}
            </button>
          </div>
        </article>
      </div>
    </section>
  );
};

const PhilosophySection = ({ copy }: { copy: LandingCopy }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const largeWords = useMemo(
    () => `${copy.philosophy.largeLinePrefix} ${copy.philosophy.largeKeyword} ${copy.philosophy.largeLineSuffix}`.split(' '),
    [copy.philosophy.largeKeyword, copy.philosophy.largeLinePrefix, copy.philosophy.largeLineSuffix]
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.manifest-small',
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.86,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%'
          }
        }
      );

      gsap.fromTo(
        '.manifest-word',
        { y: 35, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: {
            trigger: '.manifest-large',
            start: 'top 78%'
          }
        }
      );

      gsap.to('.texture-parallax', {
        yPercent: 16,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative isolate overflow-hidden bg-dark py-24 text-paper sm:py-28 lg:py-32">
      <img
        src={copy.philosophy.textureUrl}
        alt={copy.philosophy.textureAlt}
        className="texture-parallax absolute inset-0 h-[120%] w-full object-cover opacity-20"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/[0.72] to-black/[0.92]" />

      <div className="section-shell relative z-10">
        <p className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-paper/[0.64]">{copy.philosophy.title}</p>

        <p className="manifest-small mb-10 max-w-[850px] text-balance text-lg text-paper/[0.76] sm:text-2xl">
          {copy.philosophy.smallLinePrefix} <span className="font-semibold text-paper">{copy.philosophy.smallLineHighlight}</span>
        </p>

        <p className="manifest-large max-w-[1000px] text-balance font-serif text-[clamp(2.3rem,8.5vw,6.2rem)] italic leading-[0.93] text-paper">
          {largeWords.map((word, index) => {
            const isKeyword = word.replace(/[.,]/g, '').toLowerCase() === copy.philosophy.largeKeyword.toLowerCase();
            return (
              <span
                key={`${word}-${index}`}
                className={`manifest-word inline-block mr-[0.25ch] ${isKeyword ? 'text-accent' : 'text-paper'}`}
              >
                {word}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
};

const ProtocolSection = ({ copy, protocolId }: { copy: LandingCopy; protocolId: string }) => {
  const protocolRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.protocol-card');

      cards.forEach((card, index) => {
        ScrollTrigger.create({
          trigger: card,
          start: 'top top',
          end: '+=112%',
          pin: true,
          pinSpacing: index === cards.length - 1
        });

        if (index > 0) {
          const prev = cards[index - 1];
          gsap.fromTo(
            prev,
            { scale: 1, opacity: 1, y: 0, filter: 'blur(0px)' },
            {
              scale: 0.88,
              opacity: 0.22,
              y: -24,
              filter: 'blur(28px)',
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top top',
                end: '+=70%',
                scrub: true
              }
            }
          );
        }
      });

      gsap.to('.motif-rotor', {
        rotation: 360,
        transformOrigin: '50% 50%',
        duration: 24,
        repeat: -1,
        ease: 'none'
      });

      gsap.to('.scan-line', {
        y: 120,
        duration: 2.3,
        repeat: -1,
        yoyo: true,
        ease: 'power2.inOut'
      });

      gsap.to('.wave-path', {
        strokeDashoffset: -280,
        duration: 2.1,
        repeat: -1,
        ease: 'none'
      });

      gsap.to('.wave-glow', {
        opacity: 0.2,
        duration: 0.92,
        repeat: -1,
        yoyo: true,
        ease: 'power2.inOut'
      });
    }, protocolRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id={protocolId} ref={protocolRef} className="relative py-20 sm:py-24">
      <div className="section-shell mb-12 lg:mb-16">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-muted">{copy.protocol.sectionTag}</p>
        <h2 className="max-w-[850px] text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{copy.protocol.title}</h2>
      </div>

      <div className="relative">
        {copy.protocol.steps.map((step, index) => (
          <article
            key={step.number}
            className="protocol-card relative flex min-h-[74dvh] items-start pb-6 pt-20 sm:min-h-[80dvh] sm:items-center sm:py-6 sm:pt-0 lg:min-h-[84dvh]"
          >
            <div className="section-shell w-full">
              <div className="flex min-h-[22rem] items-center rounded-[3rem] border border-text/[0.16] bg-surface p-6 shadow-brutal backdrop-blur-md sm:min-h-[24rem] sm:p-8 lg:min-h-[25rem] lg:p-12">
                <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
                  <div>
                    <p className="mb-4 font-mono text-xs tracking-[0.34em] text-muted dark:text-paper/[0.8]">STEP {step.number}</p>
                    <h3 className="mb-5 text-3xl font-bold tracking-tight sm:text-4xl">{step.title}</h3>
                    <p className="max-w-[620px] text-base text-muted dark:text-paper/[0.88] sm:text-lg">{step.description}</p>
                  </div>

                  <div className="flex min-h-[12rem] items-center justify-center rounded-[2rem] border border-text/[0.18] bg-dark/[0.96] p-5 text-paper sm:min-h-[13rem] sm:p-6 lg:min-h-[15rem]">
                    {index === 0 && (
                      <svg viewBox="0 0 220 220" className="mx-auto w-full max-w-[260px]" aria-hidden="true">
                        <g className="motif-rotor" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="110" cy="110" r="86" opacity="0.35" />
                          <circle cx="110" cy="110" r="56" opacity="0.6" />
                          <circle cx="110" cy="110" r="24" opacity="0.95" />
                          <path d="M30 110H190M110 30V190" opacity="0.4" />
                        </g>
                      </svg>
                    )}

                    {index === 1 && (
                      <svg viewBox="0 0 240 180" className="mx-auto w-full max-w-[280px]" aria-hidden="true">
                        <defs>
                          <pattern id="grid-pattern" width="16" height="16" patternUnits="userSpaceOnUse">
                            <circle cx="2.5" cy="2.5" r="1.5" fill="currentColor" opacity="0.36" />
                          </pattern>
                        </defs>
                        <rect width="240" height="180" fill="url(#grid-pattern)" opacity="0.55" />
                        <line className="scan-line" x1="0" x2="240" y1="18" y2="18" stroke="#E63B2E" strokeWidth="3" />
                      </svg>
                    )}

                    {index === 2 && (
                      <svg viewBox="0 0 280 120" className="mx-auto w-full max-w-[280px]" aria-hidden="true">
                        <path d="M0 80L280 80" stroke="currentColor" opacity="0.25" />
                        <path
                          className="wave-glow"
                          d="M0 80 L20 80 L30 55 L45 100 L64 42 L82 98 L102 76 L124 80 L150 35 L172 95 L194 67 L212 81 L228 58 L246 84 L280 80"
                          stroke="#E63B2E"
                          strokeWidth="5"
                          fill="none"
                          opacity="0.45"
                        />
                        <path
                          className="wave-path"
                          d="M0 80 L20 80 L30 55 L45 100 L64 42 L82 98 L102 76 L124 80 L150 35 L172 95 L194 67 L212 81 L228 58 L246 84 L280 80"
                          stroke="#F5F3EE"
                          strokeWidth="2.8"
                          strokeLinecap="round"
                          fill="none"
                          strokeDasharray="14 10"
                          strokeDashoffset="0"
                        />
                      </svg>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

const FinalCtaSection = ({ copy, contactId }: { copy: LandingCopy; contactId: string }) => {
  const ctaRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cta-reveal',
        { y: 42, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.94,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: {
            trigger: ctaRef.current,
            start: 'top 75%'
          }
        }
      );
    }, ctaRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id={contactId} ref={ctaRef} className="section-shell py-20 sm:py-24 lg:py-28">
      <div className="rounded-[3rem] border border-text/[0.18] bg-gradient-to-br from-paper via-bg to-paper p-8 shadow-brutal sm:p-10 lg:p-14 dark:from-dark dark:via-surface dark:to-dark">
        <h2 className="cta-reveal mb-4 max-w-[900px] text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-[3.2rem]">
          {copy.finalCta.title}
        </h2>
        <p className="cta-reveal mb-8 max-w-[780px] text-base text-muted sm:text-lg">{copy.finalCta.subtitle}</p>
        <div className="cta-reveal">
          <MagneticButton href="mailto:contact@solutiicompleteit.ro" label={copy.finalCta.button} className="text-[0.74rem] uppercase tracking-[0.17em] sm:text-sm" />
        </div>
      </div>
    </section>
  );
};

const FooterSection = ({ copy, servicesHref }: { copy: LandingCopy; servicesHref: string }) => {
  return (
    <footer className="rounded-t-[4rem] bg-dark px-4 pb-10 pt-14 text-paper sm:px-6 lg:px-10 lg:pt-16">
      <div className="mx-auto grid w-full max-w-[1240px] gap-10 lg:grid-cols-[1.5fr_0.8fr_0.8fr]">
        <div>
          <p className="mb-4 text-2xl font-bold tracking-tight">Soluții Complete IT</p>
          <p className="max-w-[480px] text-paper/[0.74]">{copy.footer.brandTagline}</p>
          <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-paper/20 bg-paper/5 px-4 py-2 font-mono text-xs uppercase tracking-[0.2em] text-paper/[0.84]">
            <span className="pulse-dot inline-block h-2.5 w-2.5 rounded-full bg-green-400" />
            {copy.footer.status}
          </div>
        </div>

        <div>
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-paper/60">{copy.footer.servicesTitle}</p>
          <ul className="space-y-3 text-sm text-paper/[0.86]">
            {copy.footer.services.map((item) => (
              <li key={item}>
                <a href={servicesHref} className="lift-hover inline-flex">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-paper/60">{copy.footer.policyTitle}</p>
          <ul className="space-y-3 text-sm text-paper/[0.86]">
            {copy.footer.policies.map((item) => (
              <li key={item}>
                <a
                  href={`mailto:contact@solutiicompleteit.ro?subject=${encodeURIComponent(item)}`}
                  className="lift-hover inline-flex"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-12 w-full max-w-[1240px] border-t border-paper/[0.18] pt-5 font-mono text-xs text-paper/[0.58]">{copy.footer.legal}</p>
    </footer>
  );
};

export const LandingPage = ({ lang, altLangHref, copy }: LandingPageProps) => {
  const navRef = useRef<HTMLElement | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [atHeroTop, setAtHeroTop] = useState(true);
  const [theme, setTheme] = useState<ThemeMode>('light');

  const servicesId = copy.nav.links[0]?.href.replace('#', '') || 'servicii';
  const securityId = copy.nav.links[1]?.href.replace('#', '') || 'securitate';
  const protocolId = copy.nav.links[2]?.href.replace('#', '') || 'protocol';
  const contactId = copy.nav.links[3]?.href.replace('#', '') || 'contact';

  useEffect(() => {
    const initial = (document.documentElement.getAttribute('data-theme') as ThemeMode) || 'light';
    setTheme(initial);

    const hero = document.getElementById('hero');
    if (!hero) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setAtHeroTop(entry.isIntersecting);
      },
      { threshold: 0.56 }
    );

    observer.observe(hero);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!navRef.current) {
        return;
      }

      gsap.fromTo(
        navRef.current,
        { y: -28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.86, ease: 'power3.out' }
      );
    }, navRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!navRef.current) {
        return;
      }

      const target = theme === 'dark'
        ? {
            fill: atHeroTop ? 'rgba(13, 13, 13, 0.08)' : 'rgba(13, 13, 13, 0.68)',
            border: atHeroTop ? 'rgba(245, 243, 238, 0.24)' : 'rgba(245, 243, 238, 0.22)'
          }
        : {
            fill: atHeroTop ? 'rgba(245, 243, 238, 0.06)' : 'rgba(245, 243, 238, 0.65)',
            border: atHeroTop ? 'rgba(245, 243, 238, 0.26)' : 'rgba(17, 17, 17, 0.16)'
          };

      gsap.to(navRef.current, {
        backgroundColor: target.fill,
        borderColor: target.border,
        duration: 0.46,
        ease: 'power2.inOut'
      });
    }, navRef);

    return () => ctx.revert();
  }, [atHeroTop, theme]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousTouchAction = document.body.style.touchAction;

    if (menuOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.touchAction = previousTouchAction;
    };
  }, [menuOpen]);

  const toggleTheme = () => {
    const nextTheme: ThemeMode = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
    localStorage.setItem('sci-theme', nextTheme);
  };

  const navTextTone = atHeroTop ? 'text-paper' : 'text-text dark:text-paper';

  return (
    <>
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/[0.34] backdrop-blur-[2px] md:hidden"
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <header className="pointer-events-none fixed inset-x-0 top-4 z-50 mx-auto flex justify-center px-4 sm:top-6">
        <nav
          ref={navRef}
          className="pointer-events-auto w-full max-w-[1180px] rounded-full border px-3 py-2 shadow-glass backdrop-blur-xl sm:px-4"
        >
          <div className="flex items-center justify-between gap-2">
            <a href={lang === 'ro' ? '/' : '/en/'} className={`lift-hover rounded-full px-3 py-2 text-sm font-bold tracking-tight ${navTextTone}`}>
              Soluții Complete IT
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? copy.ui.closeMenu : copy.ui.openMenu}
              className={`lift-hover inline-flex items-center justify-center rounded-full border border-current/20 p-2 md:hidden ${navTextTone}`}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>

            <div className="hidden items-center gap-1 md:flex">
              {copy.nav.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`lift-hover rounded-full px-3 py-2 text-sm font-medium tracking-tight ${navTextTone}`}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="hidden items-center gap-2 md:flex">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === 'light' ? copy.ui.darkMode : copy.ui.lightMode}
                className={`lift-hover inline-flex h-10 w-10 items-center justify-center rounded-full border border-current/20 ${navTextTone}`}
              >
                {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
              </button>

              <a
                href={altLangHref}
                aria-label={copy.ui.switchLanguage}
                className={`lift-hover inline-flex h-10 min-w-14 items-center justify-center gap-1 rounded-full border border-current/20 px-3 font-mono text-xs uppercase tracking-[0.16em] ${navTextTone}`}
              >
                <Languages size={14} />
                {lang === 'ro' ? 'EN' : 'RO'}
              </a>

              <MagneticButton
                href="#contact"
                label={copy.ui.ctaShort}
                className="px-4 py-2 text-xs uppercase tracking-[0.15em] lg:hidden"
              />
              <MagneticButton
                href="#contact"
                label={copy.nav.cta}
                className="hidden px-4 py-2 text-xs uppercase tracking-[0.12em] lg:inline-flex"
              />
            </div>
          </div>

          {menuOpen && (
            <div className="mt-3 rounded-[2rem] border border-text/15 bg-surface/[0.92] p-4 backdrop-blur-xl md:hidden dark:border-paper/[0.18] dark:bg-dark/90">
              <div className="mb-3 grid gap-2">
                {copy.nav.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="lift-hover rounded-[1rem] border border-text/[0.12] px-4 py-3 text-sm font-semibold tracking-tight dark:border-paper/20"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleTheme}
                    aria-label={theme === 'light' ? copy.ui.darkMode : copy.ui.lightMode}
                    className="lift-hover inline-flex h-11 w-11 items-center justify-center rounded-full border border-text/[0.14] dark:border-paper/20"
                  >
                    {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
                  </button>

                  <a
                    href={altLangHref}
                    className="lift-hover inline-flex h-11 items-center justify-center gap-2 rounded-full border border-text/[0.14] px-4 font-mono text-xs uppercase tracking-[0.16em] dark:border-paper/20"
                  >
                    <Languages size={14} />
                    {lang === 'ro' ? 'EN' : 'RO'}
                  </a>
                </div>

                <MagneticButton
                  href="#contact"
                  label={copy.nav.cta}
                  onClick={() => setMenuOpen(false)}
                  className="w-full justify-center whitespace-nowrap py-3 text-[0.62rem] uppercase tracking-[0.03em] sm:text-xs sm:tracking-[0.08em]"
                />
              </div>
            </div>
          )}
        </nav>
      </header>

      <main>
        <HeroSection copy={copy} />
        <FeaturesSection copy={copy} servicesId={servicesId} securityId={securityId} />
        <PhilosophySection copy={copy} />
        <ProtocolSection copy={copy} protocolId={protocolId} />
        <FinalCtaSection copy={copy} contactId={contactId} />
      </main>

      <FooterSection copy={copy} servicesHref={copy.nav.links[0]?.href ?? '#servicii'} />
    </>
  );
};
