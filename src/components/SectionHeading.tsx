import FadeInUp from "./animations/FadeInUp";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: SectionHeadingProps) {
  return (
    <FadeInUp>
      <div className="section-heading">
        {eyebrow && <div className="section-eyebrow mono">{eyebrow}</div>}
        <h2>{title}</h2>
        <span className="section-heading-accent" />
        {subtitle && <p>{subtitle}</p>}
      </div>
    </FadeInUp>
  );
}
