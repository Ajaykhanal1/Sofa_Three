import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  href,
  linkLabel = "View all",
  action,
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && (
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
            {eyebrow}
          </p>
        )}
        <h2 className="section-title">{title}</h2>
        {subtitle && <p className="mt-1.5 max-w-2xl text-sm text-ink/55">{subtitle}</p>}
      </div>

      {action ||
        (href && (
          <Link
            href={href}
            className="group flex items-center gap-2 text-sm font-semibold text-ink transition hover:text-brand-600"
          >
            {linkLabel}
            <FiArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
        ))}
    </div>
  );
}
