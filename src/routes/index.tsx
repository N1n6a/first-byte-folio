import { createFileRoute } from "@tanstack/react-router";
import { Home, Terminal, Folder, Award, Mail } from "lucide-react";
import placeholderImg from "@/assets/project-placeholder.jpg";
import logAnalyzerImg from "@/assets/project-log-analyzer.jpg";
import certTerminalImg from "@/assets/cert-terminal-version-control.png.asset.json";
import certTerminalPdf from "@/assets/cert-terminal-version-control.pdf.asset.json";
import certItnImg from "@/assets/cert-ccna-itn.png.asset.json";
import badgeIntroCyberImg from "@/assets/badge-intro-cybersecurity.png.asset.json";
import badgeNetBasicsImg from "@/assets/badge-networking-basics.png.asset.json";
import badgeNetDevicesImg from "@/assets/badge-networking-devices.png.asset.json";
import badgeEndpointSecurityImg from "@/assets/badge-endpoint-security.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Filip Stefan — Cybersecurity Portfolio" },
      {
        name: "description",
        content:
          "Portfolio of Filip Stefan, a 2nd-year Computer Science / Cybersecurity student at AOU Egypt Branch. Projects, certifications, and skills in offensive security and infrastructure hardening.",
      },
      { property: "og:title", content: "Filip Stefan — Cybersecurity Portfolio" },
      {
        property: "og:description",
        content:
          "Filip Stefan — 2nd-year CS / Cybersecurity student at AOU Egypt. Projects, certifications, and skills.",
      },
    ],
  }),
  component: Portfolio,
});

const navItems = [
  { id: "main", label: "01_MAIN", icon: Home },
  { id: "arsenal", label: "02_ARSENAL", icon: Terminal },
  { id: "projects", label: "03_PROJECTS", icon: Folder },
  { id: "certifications", label: "04_CERTS", icon: Award },
  { id: "contact", label: "05_UPLINK", icon: Mail },
];

const skills = [
  "SQLite",
  "Python",
  "Log Analysis",
  "Packet Analysis",
  "Phishing Analysis",
  "SIEM Basics",
  "Firewall Basics",
  "Windows Security",
  "Vulnerability Scanning",
];

const projects = [
  {
    name: "Linux Log Analyzer",
    desc: "Python CLI tool that parses Linux system and auth logs, flags failed logins and anomalies, and reports suspicious activity.",
    stack: "PYTHON // LINUX",
    img: logAnalyzerImg,
    link: "https://github.com/N1n6a/linux-log-analyzer",
    comingSoon: false,
  },
  {
    name: "SOC-Help",
    desc: "A resource for new SOC analysts, with practical scenarios and documentation guidance.",
    stack: "SOC // REFERENCE",
    img: placeholderImg,
    link: "https://github.com/N1n6a/SOC-Help",
    status: "IN_DEVELOPMENT",
    comingSoon: false,
  },
];

type Cert = {
  n: string;
  name: string;
  desc: string;
  status: string;
  comingSoon: boolean;
  kind?: "badge" | "certificate";
  issuer?: string;
  img?: string;
  doc?: string;
  link?: string;
};

const certs: Cert[] = [
  {
    n: "01",
    name: "Terminal Version Control",
    desc: "Git from the terminal — init, add, commit, branch, merge. Completed Sep 2026.",
    status: "COMPLETED // SEP 2026",
    comingSoon: false,
    img: certTerminalImg.url,
    doc: certTerminalPdf.url,
  },
  {
    n: "02",
    name: "CCNA: Introduction to Networks",
    desc: "Network fundamentals — switch and router configuration, IPv4/IPv6 addressing, connectivity troubleshooting. Completed Oct 2026.",
    status: "COMPLETED // OCT 2026",
    comingSoon: false,
    kind: "badge",
    issuer: "Cisco Networking Academy",
    img: certItnImg.url,
    link: "https://www.credly.com/badges/397e617d-dc26-43e4-8631-47df6a6c51d6/public_url",
  },
  {
    n: "03",
    name: "Certification Gamma",
    desc: "Coming soon.",
    status: "TBA",
    comingSoon: true,
  },
];

type Badge = {
  name: string;
  issuer: string;
  img?: string;
  credly?: string;
};

const ciscoBadges: Badge[] = [
  {
    name: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    img: badgeIntroCyberImg.url,
    credly: "https://www.credly.com/badges/275a28e5-bf69-43f1-92ea-9f234f6ade34/public_url",
  },
  {
    name: "Networking Basics",
    issuer: "Cisco Networking Academy",
    img: badgeNetBasicsImg.url,
    credly: "https://www.credly.com/badges/dbf065b7-f8c9-471b-97ea-304429706654/public_url",
  },
  {
    name: "Networking Devices and Initial Configuration",
    issuer: "Cisco Networking Academy",
    img: badgeNetDevicesImg.url,
    credly: "https://www.credly.com/badges/7b56b0a6-f223-4366-a149-25a4971aa4c4/public_url",
  },
  {
    name: "Endpoint Security",
    issuer: "Cisco Networking Academy",
    img: badgeEndpointSecurityImg.url,
    credly: "https://www.credly.com/badges/59ddfe62-05b8-49aa-9552-11e3fbb221e6/public_url",
  },
];

const verifiedCerts = certs.filter((c) => !c.comingSoon).length;

function Portfolio() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      {/* Sidebar rail */}
      <aside className="fixed left-0 top-0 z-50 flex h-screen w-20 flex-col items-center justify-between border-r border-border bg-background/50 py-8 backdrop-blur-xl md:w-24">
        <div className="flex flex-col items-center gap-12">
          <div className="flex size-8 items-center justify-center rounded-sm border border-primary/40">
            <div className="size-2 animate-pulse bg-primary" />
          </div>
          <nav className="flex flex-col gap-10">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <a key={item.id} href={`#${item.id}`} className="group relative flex items-center justify-center">
                  <span className="absolute left-10 hidden whitespace-nowrap border border-border bg-surface px-2 py-1 font-mono text-[10px] text-primary opacity-0 transition-opacity group-hover:opacity-100 md:block">
                    {item.label}
                  </span>
                  <Icon className="size-4 text-foreground/40 transition-all group-hover:scale-110 group-hover:text-primary" />
                </a>
              );
            })}
          </nav>
        </div>
        <div className="rotate-180 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground opacity-50 [writing-mode:vertical-lr]">
          System_v4.2.0
        </div>
      </aside>

      {/* Top bar */}
      <nav className="fixed left-20 right-0 top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md md:left-24">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-8">
          <span className="font-mono text-xs font-bold uppercase tracking-tighter text-primary">
            Root.System
          </span>
          <div className="flex gap-8 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            <span className="hidden md:inline text-primary/60">STATUS: STABLE</span>
            <span className="hidden md:inline">LOC: EGYPT_NODE</span>
          </div>
        </div>
      </nav>

      <main className="px-6 pb-20 pt-40 pl-20 md:pl-24 md:px-8">
        {/* Hero */}
        <section id="main" className="mb-40 max-w-5xl">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-primary">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Active Session: AOU Egypt Node
          </div>
          <h1 className="mb-2 font-mono text-6xl font-bold leading-[0.9] tracking-tight md:text-8xl">
            Securing the <span className="text-primary">Digital</span> Frontier.
          </h1>
          <p className="mb-8 font-mono text-sm uppercase tracking-widest text-primary/80">
            Filip Stefan — AOU Egypt Node
          </p>
          <p className="max-w-xl text-xl leading-relaxed text-muted-foreground">
            3rd-year Computer Science student at AOU Egypt Branch, Cybersecurity faculty.
            Focused on SOC operations, network defense, and building resilience through
            monitoring, analysis, and controlled lab practice.
          </p>
        </section>

        {/* About / Stats */}
        <section className="mb-40 grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              label: "Academic_Path",
              h: "Year 03 / Computer Science",
              p: "Core computational theory at Arab Open University, Egypt Branch.",
              w: "45%",
            },
            {
              label: "Specialization",
              h: "Cybersecurity Faculty",
              p: "Network defense, encryption protocols, and vulnerability analysis — applied through coursework with CCNA & CEH aligned labs.",
              w: "65%",
            },
            {
              label: "Field_Focus",
              h: "Security Operations",
              p: "Building detection logic, monitoring network traffic, and responding to incidents in simulated SOC environments.",
              w: "30%",
            },
          ].map((card) => (
            <div
              key={card.label}
              className="group rounded-sm border border-border bg-surface p-8 transition-colors hover:border-primary/30"
            >
              <span className="mb-4 block font-mono text-xs uppercase text-primary">
                {card.label}
              </span>
              <h3 className="mb-4 text-2xl font-bold">{card.h}</h3>
              <p className="mb-6 text-sm leading-relaxed text-muted-foreground">{card.p}</p>
              <div className="h-1 w-full bg-surface-2">
                <div className="h-full bg-primary" style={{ width: card.w }} />
              </div>
            </div>
          ))}
        </section>

        {/* Skills */}
        <section id="arsenal" className="mb-40 max-w-7xl">
          <div className="mb-12 flex items-baseline justify-between border-b border-border pb-6">
            <h2 className="font-mono text-3xl font-bold">Technical_Arsenal</h2>
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Tools / Languages
            </span>
          </div>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-3 md:grid-cols-3">
            {skills.map((s, i) => (
              <div
                key={s}
                className="flex flex-col gap-1 bg-background p-5 transition-colors hover:bg-surface"
              >
                <span className="font-mono text-[10px] text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-sm font-semibold">{s}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="mb-40 max-w-7xl">
          <div className="mb-12 flex items-baseline justify-between border-b border-border pb-6">
            <h2 className="font-mono text-3xl font-bold">Project_Archives</h2>
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Total_Entries: {String(projects.length).padStart(2, "0")}
            </span>
          </div>
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          {projects.map((p) => {
              const Card = (
                <>
                  <div className="relative mb-6 overflow-hidden rounded-sm border border-border bg-surface">
                    {(p.comingSoon || p.status) && (
                      <span className="absolute right-3 top-3 z-10 bg-primary px-2 py-1 font-mono text-[10px] font-bold text-primary-foreground">
                        {p.status ?? "COMING_SOON"}
                      </span>
                    )}
                    <img
                      src={p.img}
                      alt={`${p.name} preview`}
                      width={1216}
                      height={704}
                      loading="lazy"
                      className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="mb-2 text-xl font-bold transition-colors group-hover:text-primary">
                        {p.name}
                      </h4>
                      <p className="text-sm text-muted-foreground">{p.desc}</p>
                    </div>
                    <span className="shrink-0 bg-surface-2 px-2 py-1 font-mono text-[10px]">
                      {p.stack}
                    </span>
                  </div>
                </>
              );
              return (
                <article key={p.name} className={`group ${p.comingSoon ? "opacity-60" : ""}`}>
                  {p.link ? (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      {Card}
                    </a>
                  ) : (
                    Card
                  )}
                </article>
              );
            })}
          </div>
        </section>

        {/* Certifications */}
        <section id="certifications" className="mb-40 max-w-7xl">
          <div className="mb-12 flex items-baseline justify-between border-b border-border pb-6">
            <h2 className="font-mono text-3xl font-bold">Verified_Credentials</h2>
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Verified: {String(verifiedCerts).padStart(2, "0")} /{" "}
              {String(certs.length).padStart(2, "0")}
            </span>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {certs.map((c) => {
              const Card = (
                <>
                  {c.img && (
                    <div className="mb-6 overflow-hidden rounded-sm border border-border bg-white">
                      <img
                        src={c.img}
                        alt={`${c.name} certificate`}
                        width={1802}
                        height={1270}
                        loading="lazy"
                        draggable={false}
                        onContextMenu={(e) => e.preventDefault()}
                        className="w-full select-none transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="mb-6 flex items-start justify-between">
                    <div className="flex size-10 items-center justify-center bg-surface-2 font-mono text-xs text-primary">
                      {c.n}
                    </div>
                    {c.comingSoon ? (
                      <span className="bg-primary px-2 py-1 font-mono text-[10px] font-bold text-primary-foreground">
                        COMING_SOON
                      </span>
                    ) : (
                      <div className="flex flex-col items-end gap-2">
                        {c.kind === "badge" && (
                          <span className="border border-primary/40 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest text-primary">
                            BADGE
                          </span>
                        )}
                        <span className="font-mono text-[10px] text-muted-foreground">{c.status}</span>
                      </div>
                    )}
                  </div>
                  <h4 className="mb-2 text-lg font-bold transition-colors group-hover:text-primary">
                    {c.name}
                  </h4>
                  {c.issuer && (
                    <span className="mb-3 block font-mono text-[10px] uppercase tracking-widest text-primary/70">
                      {c.issuer}
                    </span>
                  )}
                  <p className="text-xs leading-relaxed text-muted-foreground">{c.desc}</p>
                </>
              );
              const href = c.link ?? c.doc;
              return (
                <article
                  key={c.name}
                  className={`group rounded-sm border border-border bg-surface p-6 transition-colors hover:border-primary/40 ${c.comingSoon ? "opacity-60" : ""}`}
                >
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block h-full"
                    >
                      {Card}
                    </a>
                  ) : (
                    Card
                  )}
                </article>
              );
            })}
          </div>

          {/* Digital badges shelf */}
          <div className="mt-12">
            <div className="mb-6 flex items-baseline justify-between border-b border-border pb-4">
              <h3 className="font-mono text-xl font-bold">Digital_Badges</h3>
              <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                Credly // Cisco NetAcad
              </span>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {ciscoBadges.map((b) => {
                const Tile = (
                  <>
                    <div className="mb-4 flex items-start justify-between">
                      {b.img ? (
                        <img
                          src={b.img}
                          alt={`${b.name} badge`}
                          width={600}
                          height={600}
                          loading="lazy"
                          draggable={false}
                          onContextMenu={(e) => e.preventDefault()}
                          className="size-16 select-none object-contain"
                        />
                      ) : (
                        <div className="flex size-12 items-center justify-center border border-primary/30 bg-background">
                          <Award className="size-5 text-primary" />
                        </div>
                      )}
                      <span className="border border-primary/40 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest text-primary">
                        BADGE
                      </span>
                    </div>
                    <h5 className="text-sm font-bold leading-snug transition-colors group-hover:text-primary">
                      {b.name}
                    </h5>
                    <span className="mt-2 block font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                      {b.issuer}
                    </span>
                  </>
                );
                return b.credly ? (
                  <a
                    key={b.name}
                    href={b.credly}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block rounded-sm border border-border bg-surface p-5 transition-colors hover:border-primary/40"
                  >
                    {Tile}
                  </a>
                ) : (
                  <div
                    key={b.name}
                    className="group rounded-sm border border-border bg-surface p-5"
                  >
                    {Tile}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="max-w-7xl">
          <div className="rounded-sm border border-border bg-surface p-12">
            <h2 className="mb-6 max-w-2xl font-mono text-4xl font-bold leading-tight md:text-5xl">
              Open the <span className="text-primary">uplink</span>.
            </h2>
            <p className="mb-10 max-w-xl text-base text-muted-foreground">
              Looking for collaborators on CTFs, study groups, or security research.
              Drop me a line.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="mailto:stefanfilip118@gmail.com"
                className="inline-flex items-center gap-2 bg-primary px-6 py-3 font-mono text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                INITIATE_CONTACT →
              </a>
              <a
                href="https://github.com/N1n6a"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-border px-6 py-3 font-mono text-sm font-bold transition-colors hover:border-primary hover:text-primary"
              >
                GITHUB
              </a>
              <a
                href="https://www.linkedin.com/in/filip-stefan-76994533b"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-border px-6 py-3 font-mono text-sm font-bold transition-colors hover:border-primary hover:text-primary"
              >
                LINKEDIN
              </a>
              <a
                href="https://www.credly.com/users/filip-stefan"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-border px-6 py-3 font-mono text-sm font-bold transition-colors hover:border-primary hover:text-primary"
              >
                CREDLY
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border pl-20 md:pl-24">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-8 py-12 md:flex-row">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            &copy; 2026 — Filip Stefan. All connections encrypted. AOU Egypt Node.
          </p>
          <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            END_OF_TRANSMISSION
          </span>
        </div>
      </footer>
    </div>
  );
}
