import Image from "next/image";
import Link from "next/link";
import SectionHeading from "./SectionHeading";

type RoleImage = {
  src: string;
  alt: string;
  caption?: string;
};

type Role = {
  company: string;
  companyUrl?: string;
  title: string;
  start: string;
  end: string;
  location?: string;
  blurb: string;
  status?: "current" | "acquired" | "contract";
  note?: string;
  images?: RoleImage[];
};

const roles: Role[] = [
  {
    company: "Kolet",
    companyUrl: "https://heykolet.com",
    title: "Founder & Engineer",
    start: "2026",
    end: "Present",
    blurb:
      "WhatsApp money service, live in Nigeria and Cameroon. Sole engineer. Design and operate the full production environment on AWS: ECS Fargate services separated per market, a dedicated ECS worker, RDS, and CloudWatch alarms, with all infrastructure managed in Terraform. Observability across Sentry, Axiom and CloudWatch. Automated CI/CD via GitHub Actions for staging with tag-based controlled releases to production.",
    status: "current",
  },
  {
    company: "Kira AI",
    title: "Co-Founder & CTO",
    start: "Oct 2025",
    end: "Aug 2026",
    location: "Two-person founding team",
    blurb:
      "Built the payment integration layer across five Nigerian rails (Paystack, Flutterwave, Monnify, 9PSB and Rubies) for a WhatsApp-native banking platform, architected so a single provider outage never stops a transfer. Delivered application services on GCP Cloud Functions integrated with the WhatsApp Cloud API for conversational banking flows. Two-person founding team. 10,000+ users and ₦3B+ processed in production.",
    images: [
      {
        src: "/kira-speaking.jpg",
        alt: "Speaking on stage at Enugu Tech Fest 2026",
        caption: "Speaking at Enugu Tech Fest",
      },
      {
        src: "/kira-team.jpg",
        alt: "With Kira teammates at TD Africa",
        caption: "On the ground with the Kira team",
      },
    ],
  },
  {
    company: "Travi Mobile Ltd",
    title: "DevOps Engineer",
    start: "Oct 2025",
    end: "Aug 2026",
    location: "Remote",
    blurb:
      "Worked on the infrastructure for a transport and hospitality platform. Deployed and configured RabbitMQ inside a production Kubernetes cluster on AWS EKS running 10+ microservices, built reusable GitHub Actions CI/CD workflows adopted across services, wrote and modified Terraform across VPC, EKS, RDS and IAM, configured Nginx, debugged cluster and workload issues, and deployed through ArgoCD.",
  },
  {
    company: "Nanocodes Programming Limited",
    title: "Backend Developer",
    start: "Mar 2025",
    end: "Jan 2026",
    location: "Remote",
    blurb:
      "End-to-end ownership across multiple production clients. Designed and operated AWS infrastructure (EC2, RDS, S3), deployment pipelines, monitoring, and the application layer (Django, FastAPI, PostgreSQL).",
  },
  {
    company: "Revive Active Ltd",
    title: "Freelance Backend & Infrastructure Engineer",
    start: "Oct 2024",
    end: "Jan 2025",
    location: "United Kingdom · Remote",
    blurb:
      "Sole backend lead and architect for Activity Rewards, a gamified fitness mobile app. Designed the API, database, real-time leaderboard via WebSockets, async jobs with Celery, and end-to-end AWS deployment. Stack: Python, Django, Celery, WebSockets, AWS.",
    status: "contract",
  },
  {
    company: "Reispar Technologies",
    title: "Full Stack (Backend) Developer",
    start: "Nov 2023",
    end: "Feb 2024",
    location: "Nigeria · Remote",
    blurb:
      "Two contracts: built and deployed a mentor-mentee platform. Backend services, database design, AWS deployment, and production operations. Python, Django.",
    status: "contract",
  },
  {
    company: "Y-Queue",
    title: "Co-Founder & Lead Backend Engineer",
    start: "Aug 2022",
    end: "Nov 2025",
    location: "Nigeria · Remote",
    blurb:
      "Co-founded a social-feed-driven food delivery platform. Sole owner of infrastructure and backend for three years, as the only engineer on either: provisioned and operated the full AWS environment, managed Linux hosts and Nginx, DNS and TLS, database backups, and cloud cost on a founder budget. Ran every deployment and every production incident as the only person on call. Architected the social graph and feed ranking, real-time order dispatch and multi-stakeholder marketplace logic. 4,000+ users. Acquired November 2025.",
    status: "acquired",
  },
];

const education = {
  school: "University of Nigeria, Nsukka",
  degree: "B.Eng., Electronic Engineering",
  start: "Sep 2017",
  end: "Nov 2023",
};

const statusBadge = (status: Role["status"]) => {
  if (!status) return null;
  const map = {
    current: { label: "Current", className: "border-accent/40 bg-accent-soft text-accent" },
    acquired: { label: "Acquired", className: "border-accent/40 bg-accent-soft text-accent" },
    contract: { label: "Contract", className: "border-card-border-strong bg-card-bg text-muted" },
  } as const;
  const { label, className } = map[status];
  return (
    <span className={`shrink-0 rounded-md border px-2 py-0.5 font-mono text-[11px] ${className}`}>
      {label}
    </span>
  );
};

export default function Career() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-24 border-t border-card-border/60">
      <SectionHeading
        eyebrow="Background"
        title="Career"
        description="Where I've been, what I've built. Reverse chronological."
      />

      <ol className="mt-12 relative">
        {/* The vertical line */}
        <span
          aria-hidden
          className="absolute left-2 top-2 bottom-2 w-px bg-card-border"
        />

        {roles.map((role) => (
          <li key={`${role.company}-${role.start}`} className="relative pl-10 pb-10 last:pb-0">
            {/* The dot */}
            <span
              aria-hidden
              className="absolute left-0 top-1.5 h-4 w-4 rounded-full border-2 border-card-border-strong bg-background"
            />
            <span
              aria-hidden
              className={`absolute left-1 top-2.5 h-2 w-2 rounded-full ${
                role.status === "current" ? "bg-accent" : "bg-muted/50"
              }`}
            />

            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg font-semibold text-foreground">
                {role.companyUrl ? (
                  <Link
                    href={role.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent transition-colors"
                  >
                    {role.company}
                  </Link>
                ) : (
                  role.company
                )}
              </h3>
              <span className="font-mono text-xs text-muted">
                {role.start} — {role.end}
              </span>
            </div>

            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
              <span className="text-foreground/85">{role.title}</span>
              {role.location && (
                <>
                  <span aria-hidden className="text-muted">·</span>
                  <span className="text-muted">{role.location}</span>
                </>
              )}
              {statusBadge(role.status)}
            </div>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-foreground/80">
              {role.blurb}
            </p>

            {role.note && (
              <p className="mt-2 font-mono text-[11px] text-muted">{role.note}</p>
            )}

            {role.images && role.images.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-3">
                {role.images.map((img) => (
                  <li
                    key={img.src}
                    className="group relative overflow-hidden rounded-lg border border-card-border bg-card-bg transition-colors hover:border-accent/60"
                  >
                    <div className="relative h-44 w-32 sm:h-52 sm:w-40">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="(min-width: 640px) 160px, 128px"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    {img.caption && (
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-2 pt-6">
                        <p className="font-mono text-[10px] uppercase tracking-wide text-foreground/90">
                          {img.caption}
                        </p>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>

      <div className="mt-12 border-t border-card-border pt-8">
        <p className="font-mono text-xs uppercase tracking-widest text-muted">
          Education
        </p>
        <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="text-base font-medium text-foreground">{education.school}</h3>
          <span className="font-mono text-xs text-muted">
            {education.start} — {education.end}
          </span>
        </div>
        <p className="mt-1 text-sm text-foreground/80">{education.degree}</p>
      </div>
    </section>
  );
}
