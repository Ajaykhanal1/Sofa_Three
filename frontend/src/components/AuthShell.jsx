import Link from "next/link";

const Logo = "/images/logo/logo.png";

const benefits = [
  "Track every order from the workshop to your door",
  "Save your favourite pieces for later",
  "Pay in up to 12 interest-free instalments",
  "Members-only flash sales every week",
];

export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-2">
      <aside className="hidden bg-ink p-12 lg:flex lg:flex-col lg:justify-between">
        <Link href="/" className="flex items-center gap-3">
          <img src={Logo} alt="SofaShop" className="h-11 w-11 rounded-xl object-cover" />
          <span className="font-display text-2xl font-semibold text-white">
            Sofa<span className="text-brand-400">Shop</span>
          </span>
        </Link>

        <div>
          <h2 className="font-display text-3xl font-semibold leading-tight text-white">
            Furniture shopping, minus the guesswork.
          </h2>
          <ul className="mt-6 space-y-3 text-sm text-white/70">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
                {benefit}
              </li>
            ))}
          </ul>
        </div>

        <p className="text-xs text-white/40">
          © {new Date().getFullYear()} SofaShop · Kathmandu, Nepal
        </p>
      </aside>

      <main className="flex min-h-screen items-center justify-center bg-sand-50 px-4 py-12">
        <div className="w-full max-w-md">
          <Link href="/" className="mb-8 flex items-center gap-2 lg:hidden">
            <img src={Logo} alt="SofaShop" className="h-9 w-9 rounded-lg object-cover" />
            <span className="font-display text-xl font-semibold text-ink">
              Sofa<span className="text-brand-600">Shop</span>
            </span>
          </Link>

          <div className="rounded-2xl border border-ink/10 bg-white p-6 shadow-card sm:p-8">
            <h1 className="font-display text-2xl font-semibold tracking-tight text-ink">{title}</h1>
            {subtitle && <p className="mt-1.5 text-sm text-ink/55">{subtitle}</p>}
            <div className="mt-6">{children}</div>
          </div>

          {footer && <div className="mt-6 text-center text-sm text-ink/60">{footer}</div>}
        </div>
      </main>
    </div>
  );
}
