import { FaCreditCard, FaHeadset, FaRotateLeft, FaShieldHalved, FaTruck } from "react-icons/fa6";
import { useStorefront } from "../context/StorefrontContext";

export default function UspStrip() {
  const { trustItems } = useStorefront();

  const icons = [FaTruck, FaRotateLeft, FaShieldHalved, FaCreditCard, FaHeadset];

  return (
    <section aria-label="Why shop with us" className="container-page section">
      <div className="grid grid-cols-2 gap-grid sm:grid-cols-3 lg:grid-cols-5">
        {trustItems.map((item, index) => {
          const Icon = icons[index];
          return (
            <div
              key={item.title}
              className="flex flex-col items-start gap-3 rounded-2xl border border-ink/10 bg-white px-4 py-4 transition hover:border-brand-400 hover:shadow-card sm:flex-row"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                <Icon className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-ink">{item.title}</span>
                <span className="mt-0.5 block text-xs leading-relaxed text-ink/55">
                  {item.body}
                </span>
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
