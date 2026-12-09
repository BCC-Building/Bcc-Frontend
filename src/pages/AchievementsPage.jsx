import { Helmet } from "react-helmet-async";
import {
  ArrowDown,
  ArrowRight,
  Award,
  BadgeCheck,
  Building2,
  CalendarDays,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import AchievementsHero from "../components/achievements/AchievementsHero";
import {
  ACHIEVEMENT_CATEGORIES,
  ACHIEVEMENT_STATS,
} from "../data/achievementData";
import "../styles/achievements.css";

const organizationSchema = () => {
  const awards =
    ACHIEVEMENT_CATEGORIES.find((category) => category.id === "awards")?.items ??
    [];
  const credentials =
    ACHIEVEMENT_CATEGORIES.find(
      (category) => category.id === "certifications",
    )?.items ?? [];

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "BCC Building Creators And Consulting",
    url: "https://bcc.net.in",
    logo: "https://bcc.net.in/logo.png",
    description:
      "Construction and consulting firm established in 2017, with 1,200+ projects delivered and 50+ government clients.",
    foundingDate: "2017",
    founder: { "@type": "Person", name: "Er. Yaseen Ahmad Khan" },
    numberOfEmployees: { "@type": "QuantitativeValue", minValue: 40 },
    award: awards.map((item) => item.title),
    hasCredential: credentials.map((item) => ({
      "@type": "EducationalOccupationalCredential",
      name: item.title,
      credentialCategory:
        item.kind === "License" ? "Contractor license" : "Professional certification",
    })),
    sameAs: ["https://bcc.net.in"],
  };
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://bcc.net.in" },
    {
      "@type": "ListItem",
      position: 2,
      name: "Achievements",
      item: "https://bcc.net.in/achievements",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What certifications and licenses does BCC list?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "BCC lists ISO 9001:2015, ISO 14001:2015, OHSAS 18001, and a Class-A Contractor License.",
      },
    },
    {
      "@type": "Question",
      name: "How many projects has BCC delivered?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "BCC reports more than 1,200 projects delivered since its establishment in 2017.",
      },
    },
  ],
};

function AchievementCard({ item }) {
  return (
    <article className="achievement-card">
      <div className="achievement-card-top">
        <span className="achievement-kind">{item.kind}</span>
        <span className="achievement-year">
          <CalendarDays aria-hidden="true" size={15} />
          {item.year}
        </span>
      </div>
      <div className="achievement-card-icon" aria-hidden="true">
        {item.kind === "Certification" && <ShieldCheck size={22} strokeWidth={1.8} />}
        {item.kind === "License" && <BadgeCheck size={22} strokeWidth={1.8} />}
        {item.kind === "Award" && <Award size={22} strokeWidth={1.8} />}
        {item.kind === "Milestone" && <Building2 size={22} strokeWidth={1.8} />}
      </div>
      <h3>{item.title}</h3>
      <p>{item.desc}</p>
    </article>
  );
}

function AchievementSection({ category }) {
  return (
    <section
      className="achievement-section"
      id={category.id}
      aria-labelledby={`${category.id}-heading`}
    >
      <div className="achievement-section-heading">
        <div>
          <p className="achievement-eyebrow">{category.eyebrow}</p>
          <h2 id={`${category.id}-heading`}>{category.title}</h2>
          <p className="achievement-section-description">{category.description}</p>
        </div>
        <span className="achievement-record-count">
          {category.items.length} {category.items.length === 1 ? "record" : "records"}
        </span>
      </div>
      <div className="achievement-grid">
        {category.items.map((item) => (
          <AchievementCard key={`${item.title}-${item.year}`} item={item} />
        ))}
      </div>
    </section>
  );
}

export default function AchievementsPage() {
  const organization = organizationSchema();

  return (
    <>
      <SEO
        title="Awards, Certifications & Achievements | BCC"
        description="Explore BCC's awards, certifications, and milestones, backed by 1,200+ delivered projects and 50+ government clients."
        keywords="BCC achievements, construction awards, ISO certification, contractor license, engineering projects"
        url="https://bcc.net.in/achievements"
        image="https://bcc.net.in/og-achievements.jpg"
        schemaType="Organization"
      />
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(organization)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <div className="achievements-page">
        <AchievementsHero stats={ACHIEVEMENT_STATS} />

        <div className="achievements-content">
          <section className="achievements-intro" aria-labelledby="achievement-intro">
            <p className="achievement-eyebrow">Built on trust. Proven in the field.</p>
            <h2 id="achievement-intro">
              Credentials that matter.
              <br />
              <span>Results you can verify.</span>
            </h2>
            <p>
              Explore BCC&apos;s certifications, selected recognitions, and delivery
              milestones—all in one place for clients and partners.
            </p>
          </section>

          <nav className="achievement-index" aria-label="On this page">
            {ACHIEVEMENT_CATEGORIES.map((category) => (
              <a key={category.id} href={`#${category.id}`}>
                {category.title}
                <ArrowDown aria-hidden="true" size={15} />
              </a>
            ))}
          </nav>

          <div className="achievement-sections">
            {ACHIEVEMENT_CATEGORIES.map((category) => (
              <AchievementSection key={category.id} category={category} />
            ))}
          </div>

          <section className="achievement-cta" aria-labelledby="achievement-cta-heading">
            <div>
              <p className="achievement-eyebrow">Planning your next project?</p>
              <h2 id="achievement-cta-heading">Let&apos;s build with confidence.</h2>
              <p>
                Talk with the BCC team about your project requirements, timelines,
                and the right construction or consulting support.
              </p>
            </div>
            <Link className="achievement-cta-link" to="/contact">
              Talk to our team
              <ArrowRight aria-hidden="true" size={18} />
            </Link>
          </section>
        </div>
      </div>
    </>
  );
}
