"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent, ReactNode, TouchEvent } from "react";
import Loader from "./components/Loader";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Award,
  BookOpen,
  Braces,
  Code2,
  Database,
  FileCode,
  Layers,
  Monitor,
  Palette,
  Server,
  Smartphone,
  Terminal,
  FileText,
  FolderGit2,
  Github,
  GraduationCap,
  Instagram,
  Mail,
  MapPinned,
  UserRound,
  X,
} from "lucide-react";
const EMAIL = "mr.charlesjay.eco@gmail.com";

const CV_URL = "/Curriculum-Vitae.pdf";

const GITHUB_URL = "https://github.com/Charles-Jy/QuizWhizz_Online-Quiz-Website";

const SKILL_GROUPS = [
  {
    title: "Frontend",
    icon: Monitor,
    items: [
      { name: "HTML", icon: FileCode },
      { name: "CSS", icon: Palette },
      { name: "JavaScript", icon: Braces },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    items: [
      { name: "PHP", icon: Terminal },
      { name: "MySQL", icon: Database },
    ],
  },
  {
    title: "Framework",
    icon: Layers,
    items: [{ name: "React Native", icon: Smartphone }],
  },
];
const PROJECTS: { name: string; description: string; url: string }[] = [];
const TOUR_PHOTOS = [
  "/images/gallery-1.jpeg",
  "/images/gallery-2.jpg",
  "/images/gallery-3.jpeg",
  "/images/gallery-4.jpeg",
  "/images/gallery-5.jpeg",
  "/images/gallery-6.jpeg",
  "/images/gallery-7.jpeg",
  "/images/gallery-8.jpeg",
];

const CERTIFICATES = ["/images/Certificate.jpg"];

// Pages of the flip book, in order. The first is the cover, the last is the back cover.
// Every page is just an image. Use an even number of images (8, 10, 12...).
const BOOK_PAGES = [
  "/images/Book-1.jpg",
  "/images/Book-2.jpg",
  "/images/Book-3.jpg",
  "/images/Book-4.jpg",
  "/images/Book-5.jpg",
  "/images/Book-6.jpg",
  "/images/Book-7.jpg",
  "/images/Book-8.jpg",
];


type StoryItem = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
};

const navItems = [
  { label: "Profile", id: "profile", icon: UserRound },
  { label: "Education", id: "education", icon: GraduationCap },
  { label: "CV", id: "cv", icon: FileText },
  { label: "Skills", id: "skills", icon: Code2 },
  { label: "Projects", id: "projects", icon: FolderGit2 },
  { label: "Educ Tour", id: "tour", icon: MapPinned },
];

const profileImages = [
  "/images/Profile-101.jpg",
  "/images/Profile-102.jpg",
  "/images/Profile-103.jpg",
  "/images/Profile-104.jpg",
];

const education: StoryItem[] = [
  {
    eyebrow: "2012 — 2018",
    title: "Elementary Education",
    description:
      "Inayangan Elementary School was where I first learned to read, write, and explore the world around me.",
    image: "/images/ies.png",
  },
  {
    eyebrow: "2018 — 2022",
    title: "Junior High School",
    description:
      "Inayangan National High School was where I explored my interests, developed necessary skills, and prepared for the next step in my academic journey.",
    image: "/images/inhs.jpg",
  },
  {
    eyebrow: "2022 — 2024",
    title: "Senior High School",
    description:
      "Davao Vision College, Inc. was where I developed my critical thinking skills, where I started to excel in academics, and formed lasting friendships.",
    image: "/images/dvc.jpg",
  },
  {
    eyebrow: "2024 — Present",
    title: "College",
    description:
      "Holy Cross of Davao College was where I continued to learn, grow, and work toward my goals while gaining knowledge and experiences for the future.",
    image: "/images/hcdc.png",
  },
];

const tourCards: StoryItem[] = [
  {
    eyebrow: "Day 1 / 1st Company Visit",
    title: "MATA Technologies, Inc.",
    description:
      "Key Takeaway: Mata Technologies uses 3D technology to create virtual maps, tours, interactive experiences, and simulations.",
    image: "/images/mata.jpg",
  },
  {
    eyebrow: "Day 1 / 2nd Company Visit",
    title: "MarioSoft Solutions, Inc.",
    description:
      "Key Takeaway: MarioSoft Solutions develops technological products and systems that help businesses improve their processes and operations.",
    image: "/images/mariosoft.jpg",
  },
  {
    eyebrow: "Day 2 / 3rd Company Visit",
    title: "Cubeworks Technology Consulting and Solutions, Inc.",
    description: "Key Takeaway: Cubeworks focuses on Industrial Internet of Things (IIoT), which connects machines and devices to improve industrial operations.",
    image: "/images/cubeworks.png",
  },
  {
    eyebrow: "Day 2 / 4th Company Visit",
    title: "Sansan Global",
    description:
      "Key Takeaway: Sansan Global hires globally competitive IT professionals and software developers with skills that meet international standards.",
    image: "/images/sansan.jpg",
  },
  {
    eyebrow: "Day 3 / 5th Company Visit",
    title: "Rivan IT Cebu",
    description:
      "Key Takeaway: Rivan IT provides IT training and welcomes students from different fields, not just those taking IT-related courses.",
    image: "/images/rivanit.jpg",
  },
  {
    eyebrow: "Day 3 / 6th Company Visit",
    title: "PAGASA Visayas Planetarium",
    description:
      "Key Takeaway: PAGASA Visayas Planetarium shows us their continued efforts to improve and advance its meteorological instruments for better weather monitoring and forecasting.",
    image: "/images/pagasa.png",
  },
];

/* Image that shows its file name if the file is missing. */
function Photo({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLImageElement>(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    const img = ref.current;
    // Re-check images that failed before React was ready.
    if (img && img.complete && img.naturalWidth === 0) img.src = src;
  }, [src]);

  if (missing) {
    return <span className="photo-missing">Add {src.split("/").pop()}</span>;
  }
  return (
    <img ref={ref} src={src} alt={alt} loading="lazy" onError={() => setMissing(true)} />
  );
}

/* 3D tilt that follows the mouse. Touch screens stay still so scrolling is smooth. */
function Tilt({
  children,
  className = "",
  strength = 6,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const box = el.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    const y = (e.clientY - box.top) / box.height;
    el.style.setProperty("--rx", `${(0.5 - y) * strength}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * strength}deg`);
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
  };

  const leave = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };

  return (
    <div className={`tilt ${className}`} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </div>
  );
}

function SectionHeading({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="section-heading reveal">
      <span className="eyebrow">{label}</span>
      <h2>{title}</h2>
      <p>{children}</p>
    </div>
  );
}

function StoryList({ items }: { items: StoryItem[] }) {
  return (
    <div className="story-list">
      {items.map((item, index) => (
        <div className="reveal" key={item.title}>
          <Tilt className="story-card" strength={4}>
            <div className="story-copy">
              <span className="eyebrow">{item.eyebrow}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span className="story-number">0{index + 1}</span>
            </div>
            <div className="story-image">
              <Photo src={item.image} alt={item.title} />
            </div>
          </Tilt>
        </div>
      ))}
    </div>
  );
}

function Gallery({
  photos,
  label = "Educational tour photo",
  wide = false,
}: {
  photos: string[];
  label?: string;
  wide?: boolean;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStart = useRef(0);
  const [current, setCurrent] = useState(0);

  const open = (index: number) => {
    setCurrent(index);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = useCallback(
    (by: number) => setCurrent((i) => (i + by + photos.length) % photos.length),
    [photos.length],
  );

  const swipeEnd = (e: TouchEvent) => {
    const distance = e.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(distance) > 50) step(distance < 0 ? 1 : -1);
  };

  return (
    <>
      <div className={wide ? `photo-grid wide${photos.length === 1 ? " one" : ""}` : "photo-grid"}>
        {photos.map((src, index) => (
          <div className="reveal" key={src}>
            <Tilt className="photo-tile" strength={12}>
              <button type="button" onClick={() => open(index)} aria-label={`Open photo ${index + 1}`}>
                <Photo src={src} alt={`${label} ${index + 1}`} />
              </button>
            </Tilt>
          </div>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label="Photo viewer"
        onClick={(e) => e.target === e.currentTarget && close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onTouchStart={(e) => (touchStart.current = e.touches[0].clientX)}
        onTouchEnd={swipeEnd}
      >
        <figure>
          <Photo key={photos[current]} src={photos[current]} alt={`${label} ${current + 1}`} />
        </figure>
        <div className="lightbox-controls">
          <button type="button" onClick={() => step(-1)} aria-label="Previous photo">
            <ChevronLeft size={20} />
          </button>
          <span>
            {current + 1} / {photos.length}
          </span>
          <button type="button" onClick={() => step(1)} aria-label="Next photo">
            <ChevronRight size={20} />
          </button>
          <button type="button" onClick={close} aria-label="Close">
            <X size={20} />
          </button>
        </div>
      </dialog>
    </>
  );
}

/* Top section. The photo strip moves on its own (speed is set in globals.css). */
function ProfileSection({ children }: { children: ReactNode }) {
  return (
    <section className="profile-section" id="profile">
      <div className="profile-gallery-wrap">
        <div className="profile-gallery">
          <div className="horizontal-track">
            {/* The photos are listed twice so the loop has no gap */}
            {[...profileImages, ...profileImages].map((image, index) => (
              <div className="gallery-image" key={index} aria-hidden={index >= profileImages.length}>
                <img src={image} alt={`Profile gallery ${(index % profileImages.length) + 1}`} />
              </div>
            ))}
          </div>
        </div>
        <div className="profile-overlay">
          <h1>Charles Jay</h1>
          <p>Student · Explorer · Risk Taker</p>
        </div>
        <Tilt className="floating-photo" strength={14}>
          <Photo src="/images/Main-Profile.jpg" alt="Featured portrait" />
          <span>GET TO KNOW ME</span>
        </Tilt>
      </div>
      {children}
    </section>
  );
}

const workCards = [
  { id: "cv", label: "CV", icon: FileText, title: "My CV", text: "My background, education, and experience in one document." },
  { id: "skills", label: "Skills", icon: Code2, title: "Programming languages", text: "The languages I use to build things." },
  { id: "projects", label: "Projects", icon: FolderGit2, title: "Things I've built", text: "My code and experiments on GitHub." },
];

/* Button that opens a pop-up listing my skills, grouped, with icons. */
function SkillsModule() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button type="button" className="button solid" onClick={() => dialogRef.current?.showModal()}>
        <Layers size={16} /> View skills
      </button>
      <dialog
        ref={dialogRef}
        className="skills-dialog"
        aria-label="My skills"
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div className="skills-panel">
          <div className="skills-head">
            <div>
              <span className="eyebrow">TECH STACK</span>
              <h3>My Skills</h3>
            </div>
            <button type="button" className="icon-button" onClick={close} aria-label="Close skills">
              <X size={20} />
            </button>
          </div>
          {SKILL_GROUPS.map(({ title, icon: GroupIcon, items }) => (
            <section className="skill-group" key={title}>
              <h4>
                <GroupIcon size={16} /> {title}
              </h4>
              <ul>
                {items.map(({ name, icon: Icon }, index) => (
                  <li key={name} style={{ ["--i" as string]: index }}>
                    <Icon size={26} strokeWidth={1.4} />
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </dialog>
    </>
  );
}

function WorkContent({ id }: { id: string }) {
  if (id === "cv") {
    return CV_URL ? (
      <a className="button solid" href={CV_URL} target="_blank" rel="noreferrer">
        Open CV <ArrowUpRight size={15} />
      </a>
    ) : (
      <span className="button disabled">CV coming soon</span>
    );
  }
  if (id === "skills") return <SkillsModule />;
  return (
    <>
      {PROJECTS.map((project) => (
        <a className="project" key={project.name} href={project.url} target="_blank" rel="noreferrer">
          <strong>{project.name}</strong>
          <small>{project.description}</small>
          <ArrowUpRight size={16} />
        </a>
      ))}
      {GITHUB_URL ? (
        <a className="button solid" href={GITHUB_URL} target="_blank" rel="noreferrer">
          <Github size={16} /> Visit my GitHub <ArrowUpRight size={15} />
        </a>
      ) : (
        <span className="button disabled">
          <Github size={16} /> GitHub link coming soon
        </span>
      )}
    </>
  );
}

/* CV, Skills and Projects as a 3D carousel: drag, swipe, tap a card, or use the arrows. */
function WorkCarousel({ current, onChange }: { current: number; onChange: (index: number) => void }) {
  const drag = useRef({ down: false, moved: false, x: 0 });
  const [offsetX, setOffsetX] = useState(0);
  const total = workCards.length;
  const go = (index: number) => onChange((index + total) % total);

  const reset = (stage: HTMLElement) => {
    drag.current.down = false;
    setOffsetX(0);
    stage.style.setProperty("--tilt-x", "0deg");
    stage.style.setProperty("--tilt-y", "0deg");
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const stage = e.currentTarget;
    if (e.pointerType === "mouse") {
      const box = stage.getBoundingClientRect();
      stage.style.setProperty("--tilt-y", `${((e.clientX - box.left) / box.width - 0.5) * 8}deg`);
      stage.style.setProperty("--tilt-x", `${(0.5 - (e.clientY - box.top) / box.height) * 6}deg`);
    }
    if (!drag.current.down) return;
    const distance = e.clientX - drag.current.x;
    if (!drag.current.moved && Math.abs(distance) < 8) return;
    if (!drag.current.moved) stage.setPointerCapture(e.pointerId);
    drag.current.moved = true;
    setOffsetX(Math.max(-220, Math.min(220, distance)));
  };

  return (
    <>
      <div
        className={offsetX ? "stage dragging" : "stage"}
        onPointerDown={(e) => {
          if (e.button === 0) drag.current = { down: true, moved: false, x: e.clientX };
        }}
        onPointerMove={move}
        onPointerUp={(e) => {
          const distance = e.clientX - drag.current.x;
          if (drag.current.moved && Math.abs(distance) > 50) go(current + (distance < 0 ? 1 : -1));
          reset(e.currentTarget);
        }}
        onPointerCancel={(e) => reset(e.currentTarget)}
        onPointerLeave={(e) => reset(e.currentTarget)}
        onClickCapture={(e) => {
          // A drag should not also count as a click
          if (!drag.current.moved) return;
          e.preventDefault();
          e.stopPropagation();
          drag.current.moved = false;
        }}
        onDragStart={(e) => e.preventDefault()}
      >
        <div className="ring">
          {workCards.map(({ id, label, icon: Icon, title, text }, index) => {
            // Position around the circle: 0 is the front, -1 left, 1 right
            const place = ((((index - current + offsetX / 220 + 1.5) % total) + total) % total) - 1.5;
            const far = Math.abs(place);
            const turn = Math.max(-1, Math.min(1, place));
            const front = index === current;
            return (
              <article
                key={id}
                className={front ? "work-card on" : "work-card"}
                style={{
                  transform: `translateX(${place * 72}%) translateZ(${-far * 200}px) rotateY(${-turn * 38}deg)`,
                  zIndex: 100 - Math.round(far * 10),
                }}
                onClick={() => !front && go(index)}
              >
                <div className="work-inner" inert={!front}>
                  <div className="work-art">
                    <Icon size={58} strokeWidth={1.1} />
                  </div>
                  <span className="eyebrow">{label}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <div className="work-body">
                    <WorkContent id={id} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="carousel-controls">
        <button type="button" onClick={() => go(current - 1)} aria-label="Previous card">
          <ChevronLeft size={18} />
        </button>
        {workCards.map((card, index) => (
          <button
            type="button"
            key={card.id}
            className={index === current ? "tab on" : "tab"}
            onClick={() => go(index)}
          >
            {card.label}
          </button>
        ))}
        <button type="button" onClick={() => go(current + 1)} aria-label="Next card">
          <ChevronRight size={18} />
        </button>
      </div>
    </>
  );
}

/* A book made only of images. Tap the book, or use the arrows, to turn the pages. */
function FlipBook({ pages }: { pages: string[] }) {
  const sheets = Math.ceil(pages.length / 2); // each sheet has a front and a back page
  const [page, setPage] = useState(0);
  const step = (by: number) => setPage((p) => Math.min(sheets, Math.max(0, p + by)));
  // Slide the book so a closed cover (or back cover) sits in the middle
  const shift = page === 0 ? -25 : page === sheets ? 25 : 0;

  return (
    <div
      className="book-wrap"
      tabIndex={0}
      aria-label="Photo book"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
    >
      <div className="book" style={{ transform: `translateX(${shift}%)` }}>
        {Array.from({ length: sheets }, (_, i) => {
          const flipped = i < page;
          const back = pages[2 * i + 1];
          return (
            <div
              key={i}
              className={flipped ? "sheet flipped" : "sheet"}
              style={{ zIndex: flipped ? i + 1 : sheets - i }}
              onClick={() => (i === page ? step(1) : i === page - 1 ? step(-1) : undefined)}
            >
              <div className="face front">
                <Photo src={pages[2 * i]} alt={`Book page ${2 * i + 1}`} />
              </div>
              <div className="face back">
                {back ? <Photo src={back} alt={`Book page ${2 * i + 2}`} /> : null}
              </div>
            </div>
          );
        })}
      </div>

      <div className="carousel-controls">
        <button type="button" onClick={() => step(-1)} disabled={page === 0} aria-label="Previous page">
          <ChevronLeft size={18} />
        </button>
        <span className="book-count">
          {page} / {sheets}
        </span>
        <button type="button" onClick={() => step(1)} disabled={page === sheets} aria-label="Next page">
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

/* Two buttons: one shows the certificates, the other opens the flip book. */
function Extras() {
  const [shown, setShown] = useState<"cert" | "book" | null>(null);
  const toggle = (name: "cert" | "book") => setShown((now) => (now === name ? null : name));

  return (
    <div className="extras">
      <div className="extras-tabs">
        <button
          type="button"
          className={shown === "cert" ? "button solid" : "button"}
          aria-pressed={shown === "cert"}
          onClick={() => toggle("cert")}
        >
          <Award size={16} /> Certificates
        </button>
        <button
          type="button"
          className={shown === "book" ? "button solid" : "button"}
          aria-pressed={shown === "book"}
          onClick={() => toggle("book")}
        >
          <BookOpen size={16} /> Photo Book
        </button>
      </div>
      {shown === "cert" && (
        <div className="extras-panel" key="cert">
          <Gallery photos={CERTIFICATES} label="Certificate" wide />
        </div>
      )}
      {shown === "book" && (
        <div className="extras-panel" key="book">
          <FlipBook pages={BOOK_PAGES} />
        </div>
      )}
    </div>
  );
}

/* Floating 3D shapes that slowly turn. Pure decoration. */
const shapes = [
  { left: "8%", top: "14%", size: 90, z: -120, time: 38, ring: false },
  { left: "78%", top: "10%", size: 140, z: -380, time: 52, ring: true },
  { left: "62%", top: "46%", size: 70, z: 60, time: 30, ring: false },
  { left: "14%", top: "58%", size: 130, z: -260, time: 60, ring: true },
  { left: "40%", top: "80%", size: 100, z: -80, time: 44, ring: false },
  { left: "88%", top: "72%", size: 80, z: -200, time: 34, ring: false },
];

function Background3D() {
  return (
    <div className="bg3d" aria-hidden="true">
      <div className="bg-world">
        {shapes.map((shape, index) => (
          <div
            className="shape"
            key={index}
            style={{
              left: shape.left,
              top: shape.top,
              transform: `translateZ(${shape.z}px)`,
              ["--s" as string]: `${shape.size}px`,
              ["--t" as string]: `${shape.time}s`,
            }}
          >
            {shape.ring ? (
              <div className="ring3d" />
            ) : (
              <div className="cube">
                <i /><i /><i /><i /><i /><i />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const rootRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState("profile");
  const [card, setCard] = useState(0);

  // Fade sections in, and highlight the current menu item
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reveal = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("visible");
          reveal.unobserve(entry.target);
        }),
      { threshold: 0.1 },
    );
    root.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));
    root.classList.add("animate");

    const spy = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-45% 0px -54% 0px" },
    );
    ["profile", "education", "work", "tour"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    });

    return () => {
      reveal.disconnect();
      spy.disconnect();
    };
  }, []);

  return (
    <main ref={rootRef}>
      <Loader />  
      <Background3D />
      <aside className="sidebar">
        <a className="brand-mark" href="#profile" aria-label="Back to profile">
          C<span>.</span>
        </a>
        <nav className="side-nav" aria-label="Main navigation">
          {navItems.map(({ label, id, icon: Icon }) => {
            // CV, Skills and Projects all live in the "work" section
            const index = workCards.findIndex((item) => item.id === id);
            const isActive = index < 0 ? active === id : active === "work" && card === index;
            return (
              <a
                href={index < 0 ? `#${id}` : "#work"}
                key={id}
                className={isActive ? "active" : ""}
                onClick={() => index >= 0 && setCard(index)}
              >
                <Icon size={19} strokeWidth={1.6} />
                <span>{label}</span>
              </a>
            );
          })}
        </nav>
      </aside>

      <div className="page-content">
        <ProfileSection>
          <div className="intro-block reveal">
            <span className="eyebrow">A LITTLE INTRODUCTION</span>
            <h2>Every story starts somewhere.</h2>
            <p>
              Hello! I&apos;m Charles Jay. This portfolio is a glimpse into my
              background, my skills and projects, the places I&apos;ve experienced,
              and the moments that continue to shape my journey.
            </p>
            <h2>Get to know me more</h2>
            <p>
              Full Name: Charles Jay B. Eco <br />
              Birthday: December 12, 2006 <br />
              Age: 20 years old <br />
              Program: Bachelor of Science in Information Technology <br />
            </p>
          </div>
        </ProfileSection>

        <section className="content-section" id="education">
          <SectionHeading label="01 / EDUCATION" title="Education Background">
            Each stage of education has helped me learn, grow, and discover
            more about the person I want to become.
          </SectionHeading>
          <StoryList items={education} />
        </section>

        <section className="content-section work-section" id="work">
          <SectionHeading label="02 / MY WORK" title="CV, Skills & Projects">
            Swipe or tap a card to bring it to the front.
          </SectionHeading>
          <div className="reveal">
            <WorkCarousel current={card} onChange={setCard} />
          </div>
        </section>

        <section className="content-section" id="tour">
          <div className="reveal">
            <Tilt className="tour-cover" strength={4}>
              <Photo src="/images/Tour-Cover.jpg" alt="Educational tour cover" />
              <div className="tour-cover-copy">
                <span className="eyebrow">03 / LEARNING THROUGH EXPERIENCE</span>
                <h2>Cebu Educational Tour</h2>
                <p>Places, people, and memories along the way.</p>
              </div>
            </Tilt>
          </div>
          <SectionHeading label="THE JOURNAL" title="The Journey">
            A collection of moments from an educational experience that
            brought learning beyond the classroom.
          </SectionHeading>
          <StoryList items={tourCards} />

          <div className="reveal extras-block">
            <SectionHeading label="MORE FROM THE TRIP" title="Certificates & Photo Book">
              Choose one to open it.
            </SectionHeading>
            <Extras />
          </div>

          <div className="gallery-block">
            <SectionHeading label="THE GALLERY" title="Moments in pictures">
              Tap a photo to see it larger.
            </SectionHeading>
            <Gallery photos={TOUR_PHOTOS} />
          </div>
        </section>

        <footer className="footer" id="footer">
          <div>
            <span className="eyebrow">THANK YOU FOR VISITING</span>
            <h2>Let&apos;s stay connected.</h2>
          </div>
          <div className="social-links">
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
              <Instagram size={17} /> Instagram <ArrowUpRight size={15} />
            </a>
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
              <UserRound size={17} /> Facebook <ArrowUpRight size={15} />
            </a>
            <a href={`mailto:${EMAIL}`}>
              <Mail size={17} /> Email <ArrowUpRight size={15} />
            </a>
          </div>
          <span className="copyright">© 2026 CHARLES JAY. ALL RIGHTS RESERVED.</span>
        </footer>
      </div>
    </main>
  );
}
