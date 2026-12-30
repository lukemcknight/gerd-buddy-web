import { Apple } from "lucide-react";
import { APP, APP_STORE_URL } from "@/config/site";

interface AppCtaProps {
  title: string;
  body: string;
  /** Read by lib/analytics.ts so each position's clicks can be compared. */
  placement: "article_mid" | "article_end";
}

const AppCta = ({ title, body, placement }: AppCtaProps) => (
  <aside aria-label="GERDBuddy app" data-placement={placement} className="card-elevated p-5 sm:p-6">
    <div className="flex items-start gap-4">
      <img
        src="/gerdbuddy-icon-512.png"
        alt=""
        width={56}
        height={56}
        loading="lazy"
        className="w-14 h-14 rounded-xl shrink-0"
      />
      <div className="space-y-1">
        <p className="text-lg font-display font-semibold leading-snug">{title}</p>
        <p className="text-muted-foreground leading-relaxed">{body}</p>
      </div>
    </div>
    <a
      href={APP_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-base font-semibold text-primary-foreground transition-opacity hover:opacity-90"
    >
      <Apple className="w-5 h-5" aria-hidden="true" />
      Get it on the App Store
    </a>
    <p className="mt-3 text-center text-xs text-muted-foreground">
      {APP.pricing.freeTrialDays}-day free trial for eligible subscribers, then ${APP.pricing.annualUsd}/year or ${APP.pricing.monthlyUsd}/month. {APP.devices}.
    </p>
  </aside>
);

export default AppCta;
