"use client";
import { createContext, useContext, useState, useEffect, useRef } from "react";
import { createTranslator } from "next-intl";
import { motion, useScroll } from "motion/react";
import {
  Sun,
  Moon,
  Globe,
  ChevronDown,
  Menu,
  X,
  Download,
  MapPin,
  Mail,
  SquareTerminal,
  Layers,
  Monitor,
  Network,
  Shield,
  CodeXml,
  Cpu,
  Megaphone,
  Users,
  GraduationCap,
  Share2,
  Search,
  Mouse,
  Command,
  ExternalLink,
  BookOpen,
  FileText,
  ShoppingCart,
  ChartColumn,
  ChevronUp,
  MessageSquare,
  Braces,
} from "lucide-react";
import {
  profile as p,
  jobs,
  tags,
  projects,
  levels,
  certificates,
  testimonials,
} from "../content/profile";
import services from "../content/services.json";
import { SkillIcon } from "./skill-icon";
import skills from "../content/skills.json";
import posts from "../content/articles.json";
import routes from "./routes.json";
import Form from "./form";
import { Button } from "./button";
const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;
const github = "https://github.com/" + p.github;
const icons = [
  Network,
  Cpu,
  Globe,
  ShoppingCart,
  Monitor,
  ChartColumn,
  Megaphone,
  Users,
];
const ids = [
  "accueil",
  "profil",
  "experience",
  "competences",
  "projets",
  "services",
  "formation",
  "entrepreneuriat",
  "blog",
  "contact",
];
const labels = [
  [
    "Accueil",
    "À propos",
    "Expériences",
    "Compétences",
    "Projets",
    "Services",
    "Formations",
    "Entrepreneuriat",
    "Blog",
    "Contact",
  ],
  [
    "Home",
    "About",
    "Experience",
    "Skills",
    "Projects",
    "Services",
    "Education",
    "Entrepreneurship",
    "Blog",
    "Contact",
  ],
];
const roles = [
  "IT Specialist",
  "Systems & Networks",
  "Digital Strategist",
  "Web Developer",
  "Tech Entrepreneur",
];
const commands = [
  "help",
  "about",
  "skills",
  "projects",
  "experience",
  "contact",
  "clear",
];
function Logo() {
  return (
    <a href="/#accueil" aria-label="Adou JAK" className="logo">
      <svg viewBox="0 0 103 40" fill="currentColor">
        <path d="M6 4h24v21Q30 36 18 36H1l4-8h12q4 0 4-4V12H6zM25 36 43 4h10l13 32h-10l-8-22-7 14h9l3 8zM65 4h9v12L87 4h12L82 19l16 17H86L74 23v13h-9z" />
        <circle cx="100" cy="33" r="3" fill="#ff832f" />
      </svg>
    </a>
  );
}
function Git() {
  return <span className="git" />;
}
// Join existing arcs in both directions so the portrait never jumps between cities.
const itinerary =
  [1, 5, -10, -2, 4, -14, -6, -1]
    .map((index, i) => {
      const [x, y, cx, cy, tx, ty] = routes[Math.abs(index) - 1]
        .replace(/[MQ]/g, "")
        .split(/\s+/)
        .map(Number);
      const reverse = index < 0;
      const start = i === 0 ? `M${x} ${y}` : "";
      return start + ` Q${cx} ${cy} ${reverse ? x : tx} ${reverse ? y : ty}`;
    })
    .join("") + " Z";

function GlobeArt({ paused }: { paused: boolean }) {
  return (
    <div className="orbital" aria-hidden="true">
      <picture>
        <source srcSet="/globe.avif" type="image/avif" />
        <img src="/globe.webp" fetchPriority="high" alt="" />
      </picture>
      {p.portrait && (
        <svg viewBox="0 0 1000 1000">
          <defs>
            <clipPath id="traveller-crop">
              <circle r="38" />
            </clipPath>
          </defs>
          <g transform={paused ? "translate(471 547)" : undefined}>
            {!paused && (
              <animateMotion
                path={itinerary}
                dur="26s"
                rotate="0"
                repeatCount="indefinite"
              />
            )}
            <g className="traveller">
              <circle r="44" fill="#051327" stroke="#ff943c" strokeWidth="3" />
              <image
                href={p.portrait}
                x="-89"
                y="-44"
                width="178"
                height="267"
                clipPath="url(#traveller-crop)"
              />
              <circle r="38" fill="none" stroke="#fff" strokeWidth="2" />
            </g>
          </g>
        </svg>
      )}
    </div>
  );
}
type CvFiles = { fr: string; en: string };
const CvContext = createContext<CvFiles | null>(null);

export function CvProvider({
  files,
  children,
}: {
  files: CvFiles;
  children: React.ReactNode;
}) {
  const [links, setLinks] = useState<CvFiles | null>(null);
  useEffect(() => {
    function makeLink(base64: string) {
      if (!base64) return "";
      const bytes = Uint8Array.from(atob(base64), (char) => char.charCodeAt(0));
      return URL.createObjectURL(
        new Blob([bytes], { type: "application/pdf" }),
      );
    }
    const next = { fr: makeLink(files.fr), en: makeLink(files.en) };
    setLinks(next);
    return () => {
      for (const url of Object.values(next)) if (url) URL.revokeObjectURL(url);
    };
  }, [files.fr, files.en]);
  return <CvContext.Provider value={links}>{children}</CvContext.Provider>;
}

export default function Site({
  items,
  initial,
}: {
  items: {
    title: string;
    toc: string[];
    minutes: number;
    body: React.ReactNode;
  }[][];
  initial: number;
}) {
  const [l, lang] = useState(0),
    [light, theme] = useState(false),
    [modal, open] = useState(""),
    [role, cycle] = useState(0),
    [cat, filter] = useState(0),
    [skill, choose] = useState(0),
    [country, move] = useState(1),
    [q, search] = useState(""),
    [topic, setTopic] = useState(-1),
    [term, log] = useState<string[]>([]),
    [query, find] = useState(""),
    [subject, quote] = useState(""),
    [shared, share] = useState(false),
    [active, mark] = useState("accueil"),
    [repos, load] = useState<any[]>([]),
    [pause, freeze] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null),
    { scrollYProgress } = useScroll();
  const en = l === 1,
    t = (a: string, b: string) => (en ? b : a),
    locale = en ? "en" : "fr",
    nav = labels[l],
    cvName = "CV-Adou-JAK-" + locale + ".pdf",
    cvPath = "/" + cvName;
  const pdfLinks = useContext(CvContext);
  const cv = pdfLinks?.[locale] || cvPath;
  function downloadCV(event: React.MouseEvent<HTMLAnchorElement>) {
    if (!pdfLinks || event.currentTarget.href.startsWith("blob:")) return;
    event.preventDefault();
    window.alert(
      t(
        "Vérifie le fichier dans le dossier public",
        "Check the file in the public folder",
      ) +
        " / " +
        event.currentTarget.download,
    );
  }

  const tr = createTranslator({
    locale,
    messages: {
      contact: t("Me contacter", "Contact me"),
      cv: t("Télécharger mon CV", "Download my CV"),
      project: t("Découvrir mes projets", "Explore my projects"),
    },
  });
  const cats = t(
    "Systèmes et infrastructures|Réseaux|Cybersécurité|Développement et automatisation|Intelligence artificielle|Marketing digital|Compétences transversales",
    "Systems and infrastructure|Networking|Cybersecurity|Development and automation|Artificial intelligence|Digital marketing|Professional skills",
  ).split("|");
  const topics = t(
    "Informatique|Réseaux|Cybersécurité|Administration systèmes|Intelligence artificielle|Développement web|Marketing digital|Entrepreneuriat|Retour d’expérience|Carrière et apprentissage",
    "IT|Networking|Cybersecurity|Systems administration|Artificial intelligence|Web development|Digital marketing|Entrepreneurship|Field notes|Career and learning",
  ).split("|");
  useEffect(() => {
    lang(localStorage.lang === "en" ? 1 : 0);
    theme(localStorage.theme === "light");
    freeze(matchMedia("(prefers-reduced-motion: reduce)").matches);
    function keys(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open("palette");
      }
    }
    function track() {
      mark(
        ids
          .filter(
            (id) =>
              (document.getElementById(id)?.getBoundingClientRect().top ??
                Infinity) < 160,
          )
          .pop() || "accueil",
      );
    }
    track();
    window.addEventListener("keydown", keys);
    window.addEventListener("scroll", track);
    return () => {
      window.removeEventListener("keydown", keys);
      window.removeEventListener("scroll", track);
    };
  }, []);
  useEffect(() => {
    if (pause) return;
    let timer = setInterval(() => cycle((v) => (v + 1) % 5), 4200);
    return () => clearInterval(timer);
  }, [pause]);
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  useEffect(() => {
    if (modal) {
      dialog.current?.showModal();
      find("");
      dialog.current?.querySelector("input")?.focus();
    } else dialog.current?.close();
  }, [modal]);
  useEffect(() => {
    if (modal === "github")
      fetch(
        "https://api.github.com/users/" +
          p.github +
          "/repos?sort=updated&per_page=6",
      )
        .then((r) => r.json())
        .then((data) => {
          if (Array.isArray(data)) load(data);
        })
        .catch(() => {});
  }, [modal]);
  const link = (i: number) => (
    <a
      key={i}
      href={"/#" + ids[i]}
      onClick={() => open("")}
      className={initial === -1 && active === ids[i] ? "current" : ""}
    >
      {nav[i]}
    </a>
  );
  const contact = (
    <a href="/#contact" className="btn primary">
      <Mail />
      {tr("contact")}
    </a>
  );
  const terminal = (
    <button
      title="Terminal"
      aria-label="Terminal"
      onClick={() => open("Terminal")}
    >
      <SquareTerminal />
    </button>
  );
  const palette = (
    <button className="kbd" title="Ctrl + K" onClick={() => open("palette")}>
      <Command /> K
    </button>
  );
  const head = (i: number, name: string) => (
    <>
      <small className="over">{nav[i]}</small>
      <h2>{name}</h2>
    </>
  );
  const cards = (i: number) => {
    let Icon = icons[i],
      pr = projects[i];
    return (
      <a key={i} href={"/" + pr[0] + "/"} className="card project">
        <div className={"illustration v" + i}>
          <Icon />
        </div>
        <small className={"state s" + i}>{pr[l + 2] as string}</small>
        <h3>{items[i][l].title}</h3>
      </a>
    );
  };
  const article = (i: number) => (
    <a className="card post-card" key={i} href={"/" + posts[i][0] + "/"}>
      <small>
        {posts[i][6] ? (
          <span aria-hidden="true">{posts[i][6]} </span>
        ) : (
          t("Brouillon · ", "Draft · ")
        )}
        {topics[+posts[i][1]]} · {items[i + 8][l].minutes} min
      </small>
      <h3>{items[i + 8][l].title}</h3>
      {posts[i][4 + l] && <p>{posts[i][4 + l]}</p>}
    </a>
  );
  const detail = items[initial]?.[l],
    pr = projects[initial],
    post = posts[initial - projects.length],
    DetailIcon = icons[initial] || BookOpen;
  const filtered = posts
    .map((a, i) => i)
    .filter(
      (i) =>
        (topic < 0 || topic === posts[i][1]) &&
        [items[i + 8][l].title, posts[i][4 + l], topics[+posts[i][1]]]
          .join(" ")
          .toLowerCase()
          .includes(q.trim().toLowerCase()),
    );
  const request =
    t(
      "Bonjour Adou, je souhaite un devis pour la prestation suivante : ",
      "Hello Adou, I would like a quote for ",
    ) +
    subject +
    ".";
  const mail =
    "mailto:" +
    p.email +
    "?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(request);
  const normalizeWhatsApp = (value: unknown): string[] => {
    const inputs = Array.isArray(value) ? value : [value];
    return inputs.flatMap((item) => {
      if (typeof item !== "string") return [];
      return item
        .replace(/https?:\/\/wa\.me\//gi, "")
        .split(/[,;\/\n]+/)
        .map((part) => part.split("?")[0].trim())
        .filter(
          (part) =>
            /^\+?[0-9 ()-]+$/.test(part) &&
            /^\d{7,15}$/.test(part.replace(/\D/g, "")),
        );
    });
  };
  const photos: { aboutPhoto?: string; workPhoto?: string } = {
    aboutPhoto: "",
    workPhoto: "",
    ...p,
  };
  const phones = normalizeWhatsApp(p.whatsapp);
  const whatsappLinks = (withQuote: boolean) =>
    phones.map((number) => (
      <a
        className="btn wa"
        key={number}
        href={
          "https://wa.me/" +
          number.replace(/[^0-9]/g, "") +
          (withQuote ? "?text=" + encodeURIComponent(request) : "")
        }
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageSquare /> WhatsApp · {number}
      </a>
    ));
  return (
    <div
      className={"site " + (light ? "light " : "") + (pause ? "paused" : "")}
    >
      <header>
        <motion.div style={{ scaleX: scrollYProgress }} className="progress" />
        <div className="wrap bar">
          <Logo />
          <nav>{[0, 1, 2, 3, 4, 5, 8].map(link)}</nav>
          <div className="tools">
            <button
              onClick={() => open("lang")}
              aria-label={t("Langue", "Language")}
            >
              <Globe />
              {locale.toUpperCase()}
              <ChevronDown size={14} />
            </button>
            <button
              aria-label={t("Changer le thème", "Toggle theme")}
              onClick={() => {
                localStorage.theme = light ? "dark" : "light";
                theme(!light);
              }}
            >
              {light ? <Moon /> : <Sun />}
            </button>
            <a
              className="cvNav"
              href={cv}
              download={cvName}
              onClick={downloadCV}
              aria-label={tr("cv")}
              title={tr("cv")}
            >
              <Download />
            </a>
            {contact}
            <button
              className="menu"
              aria-label="Menu"
              onClick={() => open("Menu")}
            >
              <Menu />
            </button>
          </div>
        </div>
      </header>
      {detail ? (
        <main className="wrap detail">
          <a href={pr ? "/#projets" : "/#blog"}>{pr ? nav[4] : nav[8]}</a>
          <div className="illustration">
            {post?.[6] ? (
              <span className="post-icon" aria-hidden="true">
                {post[6]}
              </span>
            ) : (
              <DetailIcon />
            )}
          </div>
          <small className={pr ? "state s" + initial : ""}>
            {pr
              ? String(pr[2 + l]) + " · " + pr[4]
              : (post[4] ? topics[+post[1]] : t("Brouillon", "Draft")) +
                " · " +
                detail.minutes +
                " min"}
          </small>
          <h1>{detail.title}</h1>
          {!pr && (
            <aside>
              {detail.toc.map((h, i) => (
                <a key={h} href={"#part" + i}>
                  {h}
                </a>
              ))}
            </aside>
          )}
          <article className={post ? "post-body" : undefined}>
            {detail.body}
          </article>
          <Button
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(location.href);
                share(true);
              } catch {
                open("share");
              }
            }}
          >
            <Share2 />
            {shared
              ? t("Lien copié", "Link copied")
              : t("Copier le lien", "Copy link")}
          </Button>{" "}
          <Button onClick={() => open("share")}>
            {t("Partager", "Share")}
          </Button>
          <h2>
            {pr
              ? t("Autres projets", "More projects")
              : t("À lire aussi", "Related reading")}
          </h2>
          <div className="grid2">
            {pr
              ? [cards((initial + 1) % 8), cards((initial + 2) % 8)]
              : [article((initial - 7) % 7), article((initial - 6) % 7)]}
          </div>
        </main>
      ) : (
        <main>
          <section id="accueil" className="hero">
            <div className="wrap stage">
              <div className="earth hero-art">
                <GlobeArt paused={pause} />
                {p.portrait && (
                  <div className="profile-frame">
                    <img src={p.portrait} alt={p.name} fetchPriority="high" />
                  </div>
                )}
              </div>
              <div className="intro">
                {p.available && (
                  <span className="status">
                    <i />
                    {t(
                      "Disponible pour de nouvelles opportunités",
                      "Open to new opportunities",
                    )}
                  </span>
                )}
                <div className="hello">
                  {t("Bonjour, je suis", "Hello, I’m")}
                </div>
                <h1>
                  KANGA
                  <br />
                  Adou Jésus<span>.</span>
                </h1>
                <button
                  className="role"
                  title={
                    pause
                      ? t("Reprendre les animations", "Resume animations")
                      : t("Suspendre les animations", "Pause animations")
                  }
                  onClick={() => freeze(!pause)}
                >
                  <b>&gt;_</b> <span key={role}>{roles[role]}</span>
                  <i />
                </button>
                <p>
                  {t(
                    "Je connecte les infrastructures, les technologies et les idées pour créer des solutions numériques à fort impact.",
                    "I connect infrastructure, technology and ideas to build digital solutions that make a difference.",
                  )}
                </p>
                <div className="actions">
                  <a href="#projets" className="btn primary">
                    <Layers />
                    <span className="full">{tr("project")}</span>
                    <span className="short">
                      {t("Mes projets", "Projects")}
                    </span>
                  </a>
                  <a
                    className="btn"
                    href={cv}
                    download={cvName}
                    onClick={downloadCV}
                    aria-label={tr("cv")}
                  >
                    <Download />
                    <span className="full">{tr("cv")}</span>
                    <span className="short">{t("Mon CV", "My CV")}</span>
                  </a>
                </div>
                <div className="meta">
                  <span>
                    <MapPin />
                    Malabo, {t("Guinée équatoriale", "Equatorial Guinea")}
                  </span>
                  <em />
                  <a href={github} aria-label="GitHub">
                    <Git />
                  </a>
                  {p.linkedin && <a href={p.linkedin}>LinkedIn</a>}
                  {terminal}
                  {palette}
                </div>
              </div>
              <a className="scroll" href="#profil" aria-label={nav[1]}>
                <Mouse />
                <ChevronDown />
              </a>
            </div>
          </section>
          <section id="profil">
            <div className="wrap split">
              <div>
                {head(
                  1,
                  t(
                    "La technologie au service de la performance.",
                    "Technology that helps people work better.",
                  ),
                )}
                <p>
                  {t(
                    "Je suis KANGA Adou Jésus, informaticien et stratège digital ivoirien basé à Malabo. J’accompagne les organisations dans la gestion de leurs infrastructures, l’optimisation de leurs processus et le développement de leur présence numérique.",
                    "I’m KANGA Adou Jésus, an Ivorian IT specialist and digital strategist based in Malabo. I help organisations manage their infrastructure, improve everyday processes and grow their online presence.",
                  )}
                </p>
                <p>
                  {t(
                    "Mon parcours entre support informatique et communication m’a appris à écouter les utilisateurs avant de choisir un outil. Je poursuis ma formation en sécurité, en automatisation et en IA pour accompagner la transformation numérique en Afrique et à l’international.",
                    "Working across IT support and communication taught me to listen to users before choosing a tool. I continue to study security, automation and AI to support digital transformation in Africa and beyond.",
                  )}
                </p>
                <a className="btn primary" href="#contact">
                  {t("Discutons de votre projet", "Let’s discuss your project")}
                </a>
              </div>
              <div>
                <div className="profile-pair">
                  {photos.aboutPhoto && (
                    <img
                      className="standing"
                      src={photos.aboutPhoto}
                      alt={t(
                        "KANGA Adou Jésus en costume",
                        "KANGA Adou Jésus in a suit",
                      )}
                      loading="lazy"
                    />
                  )}
                  <div className="card map">
                    <div className="locator">
                      <img
                        src="/globe.webp"
                        alt={t("Afrique", "Africa")}
                        loading="lazy"
                      />
                      <i
                        style={{
                          left: country ? "47%" : "39.5%",
                          top: country ? "54.7%" : "52.2%",
                        }}
                      />
                    </div>
                    <div className="actions">
                      {[
                        "Côte d’Ivoire",
                        t("Guinée équatoriale", "Equatorial Guinea"),
                      ].map((a, i) => (
                        <button
                          key={a}
                          className={country === i ? "selected" : ""}
                          onClick={() => move(i)}
                        >
                          {a}
                        </button>
                      ))}
                    </div>
                    <p>
                      {country
                        ? t(
                            "Malabo · Vie professionnelle",
                            "Malabo · Professional life",
                          )
                        : t(
                            "Côte d’Ivoire · Mes origines",
                            "Côte d’Ivoire · My roots",
                          )}
                    </p>
                  </div>
                </div>
                <div className="chips">
                  {t(
                    "Intégrité|Excellence|Discipline|Autonomie|Innovation|Apprentissage continu|Sens du service|Engagement communautaire",
                    "Integrity|Excellence|Discipline|Autonomy|Innovation|Lifelong learning|Service|Community involvement",
                  )
                    .split("|")
                    .map((v) => (
                      <span key={v}>{v}</span>
                    ))}
                </div>
              </div>
            </div>
          </section>
          <section id="experience">
            <div className="wrap">
              {head(2, t("Parcours professionnel", "Professional journey"))}
              <div className="timeline">
                {jobs.map((j, i) =>
                  i < 4 ? (
                    <details key={i} open={i === 0}>
                      <summary>
                        <small>{j[1 + l]}</small>
                        <h3>{j[3 + l]}</h3>
                        {i === 0 && en
                          ? "Embassy of Côte d’Ivoire in Equatorial Guinea"
                          : j[0]}
                      </summary>
                      <p>{j[5 + l]}</p>
                    </details>
                  ) : (
                    <p key={i}>
                      <strong>{j[0]}</strong> · {j[3 + l]}
                    </p>
                  ),
                )}
              </div>
            </div>
          </section>
          <section id="competences">
            <div className="wrap">
              {head(3, t("Domaines de compétence", "Skill areas"))}
              <div className="grid2">
                <div className="options">
                  {cats.map((a, i) => {
                    let Icon = [
                      Monitor,
                      Network,
                      Shield,
                      Braces,
                      Cpu,
                      Megaphone,
                      Users,
                    ][i];
                    return (
                      <button
                        key={a}
                        aria-pressed={skill === i}
                        onClick={() => choose(i)}
                      >
                        <Icon />
                        {a}
                      </button>
                    );
                  })}
                </div>
                <div className="card">
                  <h3>{cats[skill]}</h3>
                  <div className="chips skill-list" key={skill}>
                    {skills[skill][l].map((a, i) => {
                      const name = skills[skill][0][i],
                        level = levels[name];
                      return (
                        <span
                          key={name}
                          style={{ animationDelay: i * 42 + "ms" }}
                        >
                          <SkillIcon name={name} />
                          {a}{" "}
                          {level != null &&
                            t(
                              "Opérationnel|En consolidation|En apprentissage",
                              "Operational|Consolidating|Learning",
                            ).split("|")[level]}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section id="projets">
            <div className="wrap">
              {head(4, t("Projets et réalisations", "Selected work"))}
              <div className="actions filters">
                {tags.map((a, i) => (
                  <button
                    key={i}
                    aria-pressed={cat === i}
                    onClick={() => filter(i)}
                  >
                    {a[l]}
                  </button>
                ))}
              </div>
              <div className="cards">
                {projects.map(
                  (r, i) => (!cat || r[1].some((n) => n === cat)) && cards(i),
                )}
              </div>
              {cat === 5 && (
                <p>
                  {t(
                    "Aucun projet d’IA publié pour le moment.",
                    "No published AI projects yet.",
                  )}
                </p>
              )}
              <Button onClick={() => open("github")}>
                <Git />
                {t("Dépôts publics GitHub", "Public GitHub repositories")}
              </Button>
            </div>
          </section>
          <section id="services">
            <div className="wrap">
              {head(5, t("Mes services", "How I can help"))}
              <div className="cards">
                {services.map((s, i) => {
                  const Icon = [
                    Monitor,
                    Network,
                    CodeXml,
                    Cpu,
                    Megaphone,
                    GraduationCap,
                  ][i];
                  return (
                    <div className="card service" key={i}>
                      <Icon />
                      <h3>{s[0][l]}</h3>
                      <p>{s[1][l]}</p>
                      <button
                        onClick={() => {
                          share(false);
                          quote(s[0][l]);
                          open("devis");
                        }}
                      >
                        {t("Demander un devis", "Request a quote")}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
          <section id="formation">
            <div className="wrap">
              {head(
                6,
                t("Formation et apprentissage", "Education and learning"),
              )}
              <div className="cards">
                {[
                  [
                    t("Parcours académique", "Education"),
                    t(
                      "Licence en sciences informatiques • Master 2 en réseaux et infrastructures de télécommunications (en cours)",
                      "Bachelor’s degree in Computer Science • Master’s degree in Networks and Telecommunications Infrastructure (second year in progress)",
                    ),
                  ],
                  [
                    t("Formations suivies", "Training"),
                    "Cisco Networking Academy · " +
                      nav[3] +
                      " TCP/IP • Python Essentials 1 • " +
                      t("Préparation au PCEP", "PCEP preparation"),
                  ],
                ].map(([a, b]) => (
                  <div className="card" key={a}>
                    <h3>{a}</h3>
                    {b.split(" • ").map((v) => (
                      <p key={v}>{v}</p>
                    ))}
                  </div>
                ))}
                <div className="card">
                  <h3>{t("Objectifs de formation", "Learning goals")}</h3>
                  <dl className="training-goals">
                    <dt>
                      {t("Préparation en cours", "Preparation in progress")}
                    </dt>
                    <dd>Cisco CCNA</dd>
                    <dt>{t("Objectifs retenus", "Selected goals")}</dt>
                    <dd>
                      CompTIA Network+ · Linux · DevOps ·{" "}
                      {t("Automatisation réseau", "Network automation")}
                    </dd>
                  </dl>
                </div>
              </div>
              {certificates.map((c) => (
                <a key={c.url} href={c.url}>
                  {c.title}
                </a>
              ))}
            </div>
          </section>
          <section id="entrepreneuriat">
            <div className="wrap split">
              {photos.workPhoto && (
                <img
                  className="work-photo"
                  loading="lazy"
                  src={photos.workPhoto}
                  alt={t(
                    "Adou JAK avec son ordinateur portable",
                    "Adou JAK with his laptop",
                  )}
                />
              )}
              <div>
                {head(7, "Holy Groupe Digital & Print")}
                <p>
                  {t(
                    "Avec Holy Groupe Digital & Print, j’accompagne les PME et les entrepreneurs, de la création de leur site web à la conception et à l’impression de leurs supports de communication. Mon ambition est de bâtir une agence digitale qui relie technique et création pour répondre aux besoins de chaque entreprise.",
                    "Through Holy Groupe Digital & Print, I help small businesses and entrepreneurs build websites, develop their digital communication and design and print marketing materials. My goal is to build an agency combining engineering and creative services around each business’s needs.",
                  )}
                </p>
                {testimonials.map((v) => (
                  <blockquote key={v.name}>
                    {v.text[l]} — {v.name}
                  </blockquote>
                ))}
              </div>
            </div>
          </section>
          <section id="blog">
            <div className="wrap">
              {head(8, t("Notes et ressources", "Notes and resources"))}
              <div className="actions">
                <input
                  type="search"
                  placeholder={t("Rechercher un article", "Search articles")}
                  aria-label={nav[8]}
                  value={q}
                  onChange={(e) => search(e.target.value)}
                />
                <label className="select">
                  <select
                    aria-label={t("Catégorie", "Category")}
                    value={topic}
                    onChange={(e) => setTopic(+e.target.value)}
                  >
                    <option value={-1}>
                      {t("Toutes les catégories", "All categories")}
                    </option>
                    {topics.map((a, i) => (
                      <option key={a} value={i}>
                        {a}
                      </option>
                    ))}
                  </select>
                  <ChevronDown />
                </label>
              </div>
              <div className="cards">{filtered.map(article)}</div>
              {!filtered.length && (
                <p>
                  {t("Aucun article correspondant.", "No matching article.")}
                </p>
              )}
            </div>
          </section>
          <section id="contact">
            <div className="wrap">
              {head(
                9,
                t(
                  "Construisons quelque chose d’utile ensemble.",
                  "Let’s build something useful together.",
                ),
              )}
              <p>
                {t(
                  "Vous recherchez un professionnel de l’informatique, un partenaire technique ou un accompagnement dans votre transformation numérique ? Échangeons sur vos besoins.",
                  "Looking for an IT specialist, a technical partner or guidance on digital transformation? Let’s talk about your needs.",
                )}
              </p>
              <p>
                Malabo ·{" "}
                {t(
                  "Mobilité internationale et télétravail",
                  "International mobility and remote work",
                )}
              </p>
              <div className="actions">
                <a className="btn" href={github}>
                  <Git />
                  GitHub
                </a>
                {p.email && (
                  <a className="btn" href={"mailto:" + p.email}>
                    {p.email}
                  </a>
                )}
                {p.linkedin && (
                  <a className="btn" href={p.linkedin}>
                    LinkedIn
                  </a>
                )}
                <Button onClick={() => open("CV")}>
                  <FileText />
                  {t("Aperçu du CV", "Preview CV")}
                </Button>
              </div>
              <div className="actions channels">{whatsappLinks(false)}</div>
              {endpoint && <Form l={l} subject="" />}
            </div>
          </section>
        </main>
      )}
      <footer className="wrap bar">
        <Logo />
        <span>© 2026 Adou JAK</span>
        {terminal}
        {palette}
        <button onClick={() => freeze(!pause)}>
          {pause
            ? t("Activer les animations", "Enable motion")
            : t("Pause animations", "Pause motion")}
        </button>
      </footer>
      {active !== "accueil" && (
        <a href="#accueil" className="top" aria-label={nav[0]}>
          <ChevronUp />
        </a>
      )}
      <dialog
        ref={dialog}
        onCancel={() => open("")}
        onClick={(e) => {
          if (e.target === dialog.current) open("");
        }}
        className={modal === "CV" ? "wide" : ""}
      >
        <div className="inner">
          <button
            className="close"
            aria-label={t("Fermer", "Close")}
            onClick={() => open("")}
          >
            <X />
          </button>
          {modal === "lang" &&
            ["Français", "English"].map((v, i) => (
              <button
                className="row"
                key={v}
                onClick={() => {
                  lang(i);
                  localStorage.lang = i ? "en" : "fr";
                  open("");
                }}
              >
                {v}
              </button>
            ))}
          {(modal === "Menu" || modal === "palette") && (
            <div className="options">
              {modal === "palette" && (
                <input
                  placeholder={t("Rechercher une commande", "Find a command")}
                  value={query}
                  onChange={(e) => find(e.target.value)}
                />
              )}
              {ids.map(
                (id, i) =>
                  nav[i].toLowerCase().includes(query.toLowerCase()) && link(i),
              )}
              {["Terminal", "CV"]
                .filter((a) => a.toLowerCase().includes(query.toLowerCase()))
                .map((a) => (
                  <button key={a} onClick={() => open(a)}>
                    {a}
                  </button>
                ))}
            </div>
          )}
          {modal === "CV" && (
            <>
              <h3>{p.name} · CV</h3>
              <a
                href={cv}
                download={cvName}
                onClick={downloadCV}
                className="btn primary"
              >
                <Download />
                {en ? "Download English summary" : tr("cv")}
              </a>
              {en && (
                <a
                  className="btn"
                  href={pdfLinks?.fr || "/CV-Adou-JAK-fr.pdf"}
                  download="CV-Adou-JAK-fr.pdf"
                  onClick={downloadCV}
                >
                  Original CV (FR)
                </a>
              )}
              <a
                className="btn"
                href={cv}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("Ouvrir le PDF", "Open PDF")}
              </a>
              {pdfLinks?.[locale] ? (
                <iframe title="CV" src={cv} />
              ) : pdfLinks ? (
                <p role="alert">
                  {t(
                    "Fichier absent ou illisible",
                    "Missing or unreadable file",
                  )}{" "}
                  — public{cvPath}
                </p>
              ) : (
                <p role="status">{t("Chargement du CV…", "Loading CV…")}</p>
              )}
            </>
          )}
          {modal === "Terminal" && (
            <div className="console">
              <h3>Terminal · {t("Simulation", "Simulation")}</h3>
              <p>{commands.join(" · ")}</p>
              <pre aria-live="polite">{term.join("\n")}</pre>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  let input = e.currentTarget.elements.namedItem(
                    "cmd",
                  ) as HTMLInputElement;
                  let a = input.value.trim().toLowerCase(),
                    i = commands.indexOf(a);
                  log(
                    i === 6
                      ? []
                      : [
                          ...term,
                          "jak $ " + a,
                          [
                            commands.join(" "),
                            p.name + " · IT Specialist · Malabo",
                            cats.join(", "),
                            items
                              .slice(0, 8)
                              .map((v) => v[l].title)
                              .join("\n"),
                            jobs.map((j) => j[0]).join(", "),
                            [p.email, ...phones, p.linkedin, github].join("\n"),
                          ][i] ||
                            t(
                              "Commande inconnue · help",
                              "Unknown command · help",
                            ),
                        ].slice(-12),
                  );
                  input.value = "";
                }}
              >
                <input
                  name="cmd"
                  aria-label={t("Commande", "Command")}
                  autoComplete="off"
                  placeholder="jak $ help"
                />
              </form>
            </div>
          )}
          {modal === "github" && (
            <>
              <h3>GitHub · adou-jak</h3>
              {repos.map((r) => (
                <a className="row" href={r.html_url} key={r.id}>
                  {r.name}
                </a>
              ))}
              <a className="btn" href={github + "?tab=repositories"}>
                {t("Tous les dépôts", "All repositories")}
              </a>
            </>
          )}
          {modal === "devis" && (
            <>
              <h3>{subject}</h3>
              {endpoint ? (
                <Form l={l} subject={subject} />
              ) : p.email ? (
                <div className="actions channels">
                  <a className="btn primary" href={mail}>
                    <Mail />
                    {p.email}
                  </a>
                  {whatsappLinks(true)}
                </div>
              ) : (
                <>
                  <p>
                    {t(
                      "Précisez votre besoin, les délais et le budget envisagé. Vous pouvez copier cette demande et la transmettre via un canal disponible sur mon profil GitHub.",
                      "Describe your needs, timeline and budget. Copy the request and use an available contact channel on my GitHub profile.",
                    )}
                  </p>
                  <textarea
                    defaultValue={
                      t(
                        "Bonjour Adou, je souhaite un devis pour la prestation suivante : ",
                        "Hi Adou, I would like a quote for ",
                      ) +
                      subject +
                      "\n"
                    }
                  />
                  <Button
                    onClick={async (e) => {
                      const a = e.currentTarget
                        .previousElementSibling as HTMLTextAreaElement;
                      a.select();
                      try {
                        await navigator.clipboard.writeText(a.value);
                        share(true);
                      } catch {
                        document.execCommand("copy");
                      }
                    }}
                  >
                    {shared
                      ? t("Copié", "Copied")
                      : t("Copier la demande", "Copy request")}
                  </Button>{" "}
                  <a className="btn" href={github}>
                    GitHub
                  </a>
                </>
              )}
            </>
          )}
          {modal === "share" && (
            <>
              <h3>{detail?.title}</h3>
              <a
                className="btn"
                href={
                  "https://www.linkedin.com/sharing/share-offsite/?url=" +
                  encodeURIComponent(location.href)
                }
              >
                LinkedIn
              </a>{" "}
              <a
                className="btn"
                href={
                  "https://wa.me/?text=" + encodeURIComponent(location.href)
                }
              >
                WhatsApp
              </a>
            </>
          )}
        </div>
      </dialog>
    </div>
  );
}
