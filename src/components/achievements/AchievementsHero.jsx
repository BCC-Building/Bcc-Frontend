import homeHeroImage from "../../assets/home-hero.jpg";
import ReusableHeroSection from "../common/ReusableHeroSection";

export default function AchievementsHero({ stats }) {
  return (
    <ReusableHeroSection
      eyebrow="Our record at a glance"
      title="Trusted work. Recognized quality."
      subtitle="Explore the credentials, selected recognitions, and delivery milestones behind BCC's work for government and institutional clients."
      backgroundImage={homeHeroImage}
      backgroundGradient="linear-gradient(90deg, rgba(4,18,42,0.46) 0%, rgba(6,30,75,0.3) 48%, rgba(6,30,75,0.14) 100%)"
      overlayGradient="linear-gradient(90deg, rgba(4,18,42,0.24) 0%, rgba(6,30,75,0.14) 48%, rgba(6,30,75,0.04) 100%)"
      primaryCta={{ text: "View credentials", link: "#certifications" }}
      secondaryCta={{ text: "Talk to our team", link: "/contact" }}
      trustBadges={["ISO 9001:2015", "Class-A contractor", "Established 2017"]}
      stats={stats}
    />
  );
}
