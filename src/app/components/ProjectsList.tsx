"use client";

import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";

type ProjectImage = { src: string; width: number; height: number; alt?: string };

type Project = {
  number: string;
  title: string;
  type: string;
  year?: string;
  stack: string;
  description: string;
  detail: string;
  tags: string[];
  images: ProjectImage[];
  links: { label: string; href: string; appStoreBadge?: boolean }[];
  featured?: boolean;
  badge?: string;
};

const projects: Project[] = [
  {
    number: "01",
    title: "Recore",
    type: "iOS App",
    stack: "React Native · Expo · Supabase · AI",
    featured: true,
    badge: "Coming soon",
    description:
      "A training log you write like a text message. Type your sets in one line and Recore turns them into a clean record.",
    detail:
      "Most workout apps make you tap through forms between sets. In Recore you just type, like \"bench 3x8 80kg\", and it reads the line into sets, reps and weight. Your words stay as you wrote them.\n\nFrom that record it plans your next session. Next shows the target for each lift and explains every change, like why bench press gets one more rep this time. Progress shows how your lifts moved over the weeks.\n\nIt works offline. Everything is saved on the phone first and synced to Supabase in the background. Built with React Native and Expo, with an AI parser on the server, Apple Health, a home screen widget and subscriptions through RevenueCat. Coming to the App Store soon.",
    tags: ["React Native", "Expo", "TypeScript", "Supabase", "SQLite", "AI", "RevenueCat"],
    images: [
      { src: "/projects/recore-uk-1.jpg", width: 960, height: 2081, alt: "Type your workout like a note. Recore sorts it into exercises, sets and reps." },
      { src: "/projects/recore-uk-2.jpg", width: 960, height: 2081, alt: "Know what to lift today. Every set comes with a number to beat." },
      { src: "/projects/recore-uk-3.jpg", width: 960, height: 2081, alt: "Watch your bench go up. Estimated 1RM and top sets for every lift." },
      { src: "/projects/recore-uk-4.jpg", width: 960, height: 2081, alt: "Rate it in one tap. Your next session adjusts to how it felt." },
    ],
    links: [{ label: "Visit Website", href: "https://getrecore.app" }],
  },
  {
    number: "02",
    title: "KamGremo",
    type: "iOS App",
    stack: "React Native · Expo · Supabase",
    featured: true,
    badge: "On the App Store",
    description:
      "An app that ends the \"where do we go tonight?\" debate. Spin the wheel alone, or open a room and spin with friends.",
    detail:
      "KamGremo (formerly WhereAt) is an iOS app that picks where you go. It shows bars, restaurants, coffee spots and outdoor places near you in Ljubljana, and when nobody can decide, you spin the wheel and the app picks one. Go there, spin again, or save it for later.\n\nVersion 1.1 makes it a group thing. Open a room, send the link, and friends join from the browser without installing anything. Everyone strikes one place, then you spin. You can also build your own wheels, like Friday bars, and collect passport stamps for the places you actually visit. Every Thursday there is a new wheel of the week.\n\nBuilt with React Native and Expo in strict TypeScript. Supabase handles the database, sign in and the live rooms. PostHog for analytics, Sentry for crashes. The app is in English and Slovenian.",
    tags: ["React Native", "Expo", "TypeScript", "Supabase", "PostHog", "Sentry"],
    images: [
      { src: "/projects/kamgremo-1.jpg", width: 960, height: 2086, alt: "Home screen with tonight's pick, a restaurant shown as a ticket with its distance" },
      { src: "/projects/kamgremo-2.jpg", width: 960, height: 2086, alt: "The wheel has picked a restaurant, with buttons to spin again or go" },
      { src: "/projects/kamgremo-3.jpg", width: 960, height: 2086, alt: "Opening a room so friends can join from a link and spin together" },
      { src: "/projects/kamgremo-4.jpg", width: 960, height: 2086, alt: "Onboarding screen asking \"Can't decide?\" with bar, coffee and outdoor cards" },
    ],
    links: [
      {
        label: "Download on the App Store",
        href: "https://apps.apple.com/si/app/id6776366819",
        appStoreBadge: true,
      },
      { label: "Visit Website", href: "https://whereatapp.vercel.app/" },
    ],
  },
  {
    number: "03",
    title: "Lener",
    type: "Client Website",
    stack: "Next.js · Design",
    description:
      "Slovenia's first digital kitchen provider. Tell them what you want and get a free 3D drawing before you ever visit the showroom.",
    detail:
      "Lener sells kitchens and custom-made furniture in Ljubljana, and they present themselves as the first digital kitchen provider in Slovenia: the whole purchase can start from home. The site is built around one promise: tell them what you want and you get a free 3D drawing of your kitchen and a price estimate before your first visit to the showroom.\n\nThe centrepiece is the inquiry flow. Instead of a contact form with an empty text box, it walks you through twelve quick questions about the room, the materials, the colours and the budget, one at a time, mostly with pictures to pick from. It takes about two minutes and feels more like a conversation than paperwork. By the time someone hits send, Lener already knows enough to prepare a real drawing and a real price, so the first phone call starts halfway instead of at zero.\n\nThe design is quiet on purpose: lots of white, photography of real homes and one gold accent. I designed and built the site with Next.js.",
    tags: ["Next.js", "Design", "Client Work"],
    images: [
      {
        src: "/projects/lener-1.webp",
        width: 1600,
        height: 1000,
        alt: "Lener homepage hero: a bright modern kitchen behind the headline 'Prvi digitalni ponudnik kuhinj v Sloveniji'",
      },
      {
        src: "/projects/lener-2.webp",
        width: 1600,
        height: 1000,
        alt: "Inquiry flow, step 2 of 12: choosing the kitchen shape from illustrated options",
      },
      {
        src: "/projects/lener-3.webp",
        width: 1600,
        height: 1000,
        alt: "Inquiry flow: picking the worktop material from photo swatches of wood, stone, Dekton and chipboard",
      },
      {
        src: "/projects/lener-4.webp",
        width: 1600,
        height: 1000,
        alt: "Inquiry flow: choosing a colour palette (light, dark, wood or bold)",
      },
      {
        src: "/projects/lener-5.webp",
        width: 1600,
        height: 1000,
        alt: "Gallery section with finished kitchens photographed in customers' real homes",
      },
    ],
    links: [{ label: "Visit Website", href: "https://lener.si" }],
  },
  {
    number: "04",
    title: "Trenerstvo Kovač",
    type: "Client Website",
    stack: "Next.js · Branding · SEO",
    description:
      "A personal trainer who works over WhatsApp. The site does one job: get you to send the first message.",
    detail:
      "Dušan trains his clients in Ljubljana and arranges everything over WhatsApp. He didn't want a booking system, so the site isn't one. It's the shortest path from thinking about training to sending a first message: honest prices with nothing hidden, the process explained in four steps, and answers to the questions beginners are too embarrassed to ask out loud. Every button opens WhatsApp with the first message already written, so nobody has to find the words.\n\nThe site is bilingual (Slovenian and English) and built to be found by local search. I also made his logo and business card. Built with Next.js.",
    tags: ["Next.js", "Branding", "SEO", "Client Work"],
    images: [
      {
        src: "/projects/kovac-1.webp",
        width: 1600,
        height: 1000,
        alt: "Trenerstvo Kovač homepage: Dušan coaching a client in the gym behind the headline 'Najtežje je začeti. Narediva prvi korak skupaj.'",
      },
      {
        src: "/projects/kovac-2.webp",
        width: 1600,
        height: 1000,
        alt: "Pricing section 'Jasne cene, brez presenečenj' with three training plans, each with its own WhatsApp button",
      },
      {
        src: "/projects/kovac-3.webp",
        width: 780,
        height: 1688,
        alt: "Mobile view of the homepage, with a sticky bar offering WhatsApp and call buttons",
      },
    ],
    links: [{ label: "Visit Website", href: "https://trenerstvokovac.si" }],
  },
  {
    number: "05",
    title: "Massage Booking Platform",
    type: "Web App",
    stack: "ASP.NET · C# · SQL Server",
    description:
      "Full-stack booking app for massage appointments, built as a university team project.",
    detail:
      "A full-stack web application for booking massage appointments, built as a university team project with a classmate. The app covers the core booking flow: browsing services, selecting time slots, and managing reservations, plus a basic admin panel for staff-side management.",
    tags: ["ASP.NET", "C#", "SQL Server", "University Project"],
    images: [
      { src: "/projects/massage.jpg", width: 1600, height: 993 },
      { src: "/projects/masaza-2.jpg", width: 1600, height: 1000 },
      { src: "/projects/masaza-3.jpg", width: 1600, height: 896 },
    ],
    links: [{ label: "View on GitHub", href: "https://github.com/miz3006/massage-booking-app" }],
  },
];

const isMobile = (type: string) => type === "iOS App" || type === "Mobile App";

function Lightbox({ images, index, title, onClose, maxWidth = "min(88vw, 480px)" }: { images: ProjectImage[]; index: number; title: string; onClose: () => void; maxWidth?: string }) {
  const [current, setCurrent] = useState(index);
  const [mounted, setMounted] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const hasPrev = current > 0;
  const hasNext = current < images.length - 1;

  useEffect(() => { setMounted(true); }, []);

  // Scroll lock while open; restore focus to the opener on close
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
      opener?.focus();
    };
  }, []);

  useEffect(() => {
    if (mounted) rootRef.current?.focus();
  }, [mounted]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && hasPrev) setCurrent((c) => c - 1);
      if (e.key === "ArrowRight" && hasNext) setCurrent((c) => c + 1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [hasPrev, hasNext, onClose]);

  const trapTab = (e: React.KeyboardEvent) => {
    if (e.key !== "Tab") return;
    const root = rootRef.current;
    if (!root) return;
    const focusables = Array.from(root.querySelectorAll<HTMLElement>("button"));
    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;
    if (e.shiftKey && (active === first || active === root)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && active === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const onTouchStart = (e: React.TouchEvent) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (delta > 48 && hasPrev) setCurrent((c) => c - 1);
    if (delta < -48 && hasNext) setCurrent((c) => c + 1);
  };

  const content = (
    <div
      ref={rootRef}
      onClick={onClose}
      onKeyDown={trapTab}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} screenshots`}
      tabIndex={-1}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.88)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 50,
        padding: "24px",
        cursor: "zoom-out",
        outline: "none",
      }}
    >
      {/* Prev */}
      {hasPrev && (
        <button
          onClick={(e) => { e.stopPropagation(); setCurrent(current - 1); }}
          aria-label="Previous"
          style={{
            position: "fixed",
            left: "16px",
            top: "50%",
            transform: "translateY(-50%)",
            background: "rgba(255,255,255,0.08)",
            border: "none",
            color: "#fff",
            cursor: "pointer",
            padding: "14px 16px",
            borderRadius: "2px",
            fontSize: "18px",
            lineHeight: 1,
          }}
        >
          ‹
        </button>
      )}

      <img
        src={images[current].src}
        alt={images[current].alt ?? `${title} screenshot ${current + 1}`}
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth,
          maxHeight: "90vh",
          height: "auto",
          display: "block",
          cursor: "default",
          borderRadius: "10px",
          boxShadow: "0 32px 80px rgba(0,0,0,0.6)",
        }}
      />

      {/* Next */}
      {hasNext && (
        <button
          onClick={(e) => { e.stopPropagation(); setCurrent(current + 1); }}
          aria-label="Next"
          style={{
            position: "fixed",
            right: "16px",
            top: "50%",
            transform: "translateY(-50%)",
            background: "rgba(255,255,255,0.08)",
            border: "none",
            color: "#fff",
            cursor: "pointer",
            padding: "14px 16px",
            borderRadius: "2px",
            fontSize: "18px",
            lineHeight: 1,
          }}
        >
          ›
        </button>
      )}

      {/* Counter */}
      {images.length > 1 && (
        <span
          style={{
            position: "fixed",
            bottom: "24px",
            left: "50%",
            transform: "translateX(-50%)",
            color: "rgba(255,255,255,0.7)",
            fontSize: "12px",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {current + 1} / {images.length}
        </span>
      )}

      {/* Close */}
      <button
        onClick={onClose}
        aria-label="Close"
        style={{
          position: "fixed",
          top: "20px",
          right: "24px",
          background: "none",
          border: "none",
          color: "#fff",
          cursor: "pointer",
          padding: "8px",
          opacity: 0.7,
          lineHeight: 1,
          fontSize: "24px",
        }}
      >
        ×
      </button>
    </div>
  );

  if (!mounted) return null;
  return createPortal(content, document.body);
}

function MobileGallery({ images, title }: { images: ProjectImage[]; title: string }) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollTo = (idx: number) => {
    setActive(idx);
    trackRef.current?.children[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const itemWidth = (track.children[0] as HTMLElement)?.offsetWidth ?? 0;
    const scrollLeft = track.scrollLeft;
    const idx = Math.round(scrollLeft / (itemWidth + 16));
    setActive(Math.max(0, Math.min(idx, images.length - 1)));
  };

  return (
    <div>
      {/* Scrollable track */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        style={{
          display: "flex",
          gap: "16px",
          overflowX: "auto",
          paddingBottom: "4px",
          scrollSnapType: "x mandatory",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
        className="hide-scrollbar"
      >
        {images.map((img, i) => (
          <button
            key={img.src}
            onClick={() => setLightbox(i)}
            aria-label={`View ${title} screenshot ${i + 1}`}
            style={{
              display: "block",
              padding: 0,
              background: "none",
              border: "none",
              cursor: "zoom-in",
              flexShrink: 0,
              scrollSnapAlign: "center",
              borderRadius: "18px",
              overflow: "hidden",
            }}
          >
            <Image
              src={img.src}
              alt={img.alt ?? `${title} screenshot ${i + 1}`}
              width={img.width}
              height={img.height}
              sizes="140px"
              style={{
                width: "140px",
                height: "auto",
                display: "block",
                borderRadius: "18px",
                border: "1px solid var(--divider)",
                transition: "opacity 200ms ease",
                opacity: active === i ? 1 : 0.55,
              }}
            />
          </button>
        ))}
      </div>

      {/* Dot indicators */}
      {images.length > 1 && (
        <div
          style={{
            display: "flex",
            gap: "4px",
            marginTop: "12px",
            alignItems: "center",
          }}
        >
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollTo(i)}
              aria-label={`Screenshot ${i + 1}`}
              style={{
                width: "18px",
                height: "14px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "none",
                border: "none",
                padding: 0,
                cursor: "pointer",
              }}
            >
              <span
                aria-hidden
                style={{
                  width: "18px",
                  height: "6px",
                  borderRadius: "3px",
                  background: active === i ? "var(--text)" : "var(--divider)",
                  transform: active === i ? "scaleX(1)" : "scaleX(0.34)",
                  transition: "transform 200ms ease, background 200ms ease",
                }}
              />
            </button>
          ))}
        </div>
      )}

      {lightbox !== null && (
        <Lightbox images={images} index={lightbox} title={title} onClose={() => setLightbox(null)} />
      )}
    </div>
  );
}

function WebGallery({ images, title }: { images: ProjectImage[]; title: string }) {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <>
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {images.map((img, i) => (
          <button
            key={img.src}
            onClick={(e) => { e.stopPropagation(); setLightbox(i); }}
            style={{
              display: "block",
              width: img.height > img.width ? "min(100%, 260px)" : "100%",
              margin: img.height > img.width ? "0 auto" : undefined,
              padding: 0,
              border: "1px solid var(--divider)",
              background: "none",
              cursor: "zoom-in",
              position: "relative",
              overflow: "hidden",
              borderRadius: "10px",
            }}
            aria-label={`View ${title} screenshot ${i + 1} fullscreen`}
            className="gallery-thumb"
          >
            <Image
              src={img.src}
              alt={img.alt ?? `${title} screenshot ${i + 1}`}
              width={img.width}
              height={img.height}
              sizes="(min-width: 768px) 40vw, 90vw"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
            <span
              className="gallery-overlay"
              style={{
                position: "absolute",
                inset: 0,
                background: "rgba(0,0,0,0.35)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                opacity: 0,
                transition: "opacity 200ms ease",
              }}
              aria-hidden
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
              </svg>
            </span>
          </button>
        ))}
      </div>

      {lightbox !== null && (
        <Lightbox
          images={images}
          index={lightbox}
          title={title}
          maxWidth="min(92vw, 960px)"
          onClose={() => setLightbox(null)}
        />
      )}
    </>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  if (project.links.length === 0) return null;
  return (
    <div className="flex flex-wrap items-center" style={{ gap: "1.25rem" }}>
      {project.links.map((link) =>
        link.appStoreBadge ? (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            onClick={(e) => e.stopPropagation()}
            style={{ display: "inline-block", lineHeight: 0 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/app-store-badge.svg"
              alt={link.label}
              width={120}
              height={40}
              style={{ display: "block", height: "40px", width: "auto" }}
            />
          </a>
        ) : (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="link-muted text-xs"
            onClick={(e) => e.stopPropagation()}
            style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}
          >
            {link.label}
            <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M2 10L10 2M5 2h5v5" />
            </svg>
          </a>
        )
      )}
    </div>
  );
}

/* App projects get the canvas: visible by default, no accordion */
function FeaturedProject({ project }: { project: Project }) {
  const [more, setMore] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <div
      id={`project-${project.title.toLowerCase()}`}
      style={{ borderBottom: "1px solid var(--divider)", padding: "3rem 0 3.5rem", scrollMarginTop: "4rem" }}
    >
      <div className="grid featured-grid" style={{ alignItems: "start" }}>
        {/* Left: text */}
        <div>
          <div className="flex items-baseline flex-wrap gap-x-3 gap-y-2 mb-2">
            <span
              className="font-sans"
              style={{
                color: "var(--subtle)",
                fontSize: "1.25rem",
                fontWeight: 300,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {project.number}
            </span>
            <h3
              className="font-sans"
              style={{
                fontSize: "clamp(1.9rem, 3.2vw, 2.6rem)",
                fontWeight: 300,
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
                color: "var(--text)",
                margin: 0,
              }}
            >
              {project.title}
            </h3>
            {project.badge && (
              <span
                className="text-[11px] tracking-widest uppercase"
                style={{
                  color: project.badge === "Coming soon" ? "var(--muted)" : "var(--text)",
                  border: `1px solid ${project.badge === "Coming soon" ? "var(--divider)" : "var(--text)"}`,
                  padding: "2px 10px",
                  borderRadius: "999px",
                  whiteSpace: "nowrap",
                  alignSelf: "center",
                }}
              >
                {project.badge}
              </span>
            )}
          </div>

          <p
            className="text-xs font-mono mb-5"
            style={{
              color: "var(--subtle)",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            {project.type} · {project.stack}
          </p>

          <p
            className="text-base leading-relaxed mb-6"
            style={{ color: "var(--text)", maxWidth: "46ch" }}
          >
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs"
                style={{
                  color: "var(--muted)",
                  border: "1px solid var(--divider)",
                  padding: "4px 12px",
                  borderRadius: "999px",
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          <ProjectLinks project={project} />

          <button
            type="button"
            className="row-btn text-xs tracking-widest uppercase"
            aria-expanded={more}
            aria-controls={`featured-detail-${project.number}`}
            onClick={() => setMore(!more)}
            style={{
              color: "var(--muted)",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              marginTop: "1.75rem",
            }}
          >
            <span
              aria-hidden
              style={{
                transform: more ? "rotate(45deg)" : "none",
                transition: "transform 200ms ease",
                display: "inline-block",
                fontSize: "0.95rem",
              }}
            >
              +
            </span>
            {more ? "Show less" : `More about ${project.title}`}
          </button>

          <div id={`featured-detail-${project.number}`} className={`reveal${more ? " open" : ""}`}>
            <div>
              <div style={{ paddingTop: "1.25rem" }}>
                {project.detail.split("\n\n").map((para, i, arr) => (
                  <p
                    key={i}
                    className="text-sm leading-relaxed detail-para"
                    style={{ color: "var(--text)", marginBottom: i < arr.length - 1 ? "0.875rem" : 0 }}
                  >
                    {para}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: screenshot strip, visible by default */}
        <div
          className="hide-scrollbar"
          style={{
            display: "flex",
            gap: "10px",
            overflowX: "auto",
            paddingBottom: "4px",
          }}
        >
          {project.images.map((img, i) => (
            <button
              key={img.src}
              onClick={() => setLightbox(i)}
              aria-label={`View ${project.title} screenshot ${i + 1}`}
              style={{
                display: "block",
                padding: 0,
                background: "none",
                border: "none",
                cursor: "zoom-in",
                flexShrink: 0,
                borderRadius: "16px",
                overflow: "hidden",
              }}
            >
              <Image
                src={img.src}
                alt={img.alt ?? `${project.title} screenshot ${i + 1}`}
                width={img.width}
                height={img.height}
                sizes="130px"
                priority={project.number === "01" && i < 2}
                style={{
                  width: "clamp(104px, 10.5vw, 124px)",
                  height: "auto",
                  display: "block",
                  borderRadius: "16px",
                  border: "1px solid var(--divider)",
                }}
              />
            </button>
          ))}
        </div>
      </div>

      {lightbox !== null && (
        <Lightbox
          images={project.images}
          index={lightbox}
          title={project.title}
          onClose={() => setLightbox(null)}
        />
      )}
    </div>
  );
}

export default function ProjectsList() {
  const [open, setOpen] = useState<string | null>(null);
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <>
      <style>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .gallery-thumb:hover .gallery-overlay { opacity: 1 !important; }
      `}</style>

      {featured.map((project) => (
        <FeaturedProject key={project.number} project={project} />
      ))}

      <div>
        {rest.map((project) => {
          const isOpen = open === project.number;
          const toggle = () => setOpen(isOpen ? null : project.number);
          return (
            <div
              key={project.number}
              style={{ borderBottom: "1px solid var(--divider)" }}
            >
              {/* Row */}
              <div
                className="experience-row project-row-grid grid py-7 cursor-pointer"
                style={{ gap: "1.5rem", alignItems: "start" }}
                onClick={toggle}
              >
                <span
                  className="font-sans"
                  style={{
                    color: "var(--subtle)",
                    fontSize: "1.25rem",
                    fontWeight: 300,
                    lineHeight: 1.3,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {project.number}
                </span>

                <div>
                  <h3 className="text-lg leading-tight" style={{ margin: 0, fontWeight: 400 }}>
                    <button
                      type="button"
                      className="row-btn font-sans text-lg leading-tight"
                      id={`project-btn-${project.number}`}
                      aria-expanded={isOpen}
                      aria-controls={`project-panel-${project.number}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggle();
                      }}
                      style={{ color: "var(--text)", fontWeight: 400 }}
                    >
                      {project.title}
                    </button>
                  </h3>
                  <span
                    className="text-xs tracking-wide block mt-1"
                    style={{ color: "var(--muted)" }}
                  >
                    {project.type}
                    {project.year ? ` · ${project.year}` : ""}
                  </span>
                  <p
                    className="md:hidden text-sm leading-relaxed mt-2"
                    style={{ color: "var(--muted)" }}
                  >
                    {project.description}
                  </p>
                </div>

                <p
                  className="hidden md:block text-sm leading-relaxed"
                  style={{ color: "var(--muted)" }}
                >
                  {project.description}
                </p>

                <Image
                  src={project.images[0].src}
                  alt=""
                  width={project.images[0].width}
                  height={project.images[0].height}
                  sizes="92px"
                  className="row-thumb"
                  aria-hidden
                />

                <span
                  className="text-sm pt-1"
                  aria-hidden
                  style={{
                    color: "var(--muted)",
                    transition: "transform 200ms ease",
                    display: "inline-block",
                    transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                    userSelect: "none",
                  }}
                >
                  +
                </span>
              </div>

              {/* Expanded detail */}
              <div
                id={`project-panel-${project.number}`}
                role="region"
                aria-labelledby={`project-btn-${project.number}`}
                className={`reveal${isOpen ? " open" : ""}`}
              >
                <div>
                  <div
                    className="grid detail-grid"
                    style={{
                      gap: "1.5rem",
                      paddingBottom: "3rem",
                    }}
                  >
                    <div />
                    <div
                      className="project-detail-cols grid"
                      style={{ gap: "2.5rem", alignItems: "start" }}
                    >
                      {/* Left: text */}
                      <div>
                        {/* Stack label */}
                        <p
                          className="text-xs font-mono mb-5"
                          style={{
                            color: "var(--subtle)",
                            letterSpacing: "0.06em",
                            textTransform: "uppercase",
                          }}
                        >
                          {project.stack}
                        </p>

                        {/* Detail paragraphs */}
                        <div className="mb-6" style={{ color: "var(--text)" }}>
                          {project.detail.split("\n\n").map((para, i, arr) => (
                            <p
                              key={i}
                              className="text-sm leading-relaxed detail-para"
                              style={{ marginBottom: i < arr.length - 1 ? "0.875rem" : 0 }}
                            >
                              {para}
                            </p>
                          ))}
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2 mb-5">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-xs"
                              style={{
                                color: "var(--muted)",
                                border: "1px solid var(--divider)",
                                padding: "4px 12px",
                                borderRadius: "999px",
                              }}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        {/* Links */}
                        <ProjectLinks project={project} />
                      </div>

                      {/* Right: gallery */}
                      {project.images.length > 0 && (
                        isMobile(project.type)
                          ? <MobileGallery images={project.images} title={project.title} />
                          : (
                            <div className="gallery-sticky">
                              <WebGallery images={project.images} title={project.title} />
                            </div>
                          )
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
