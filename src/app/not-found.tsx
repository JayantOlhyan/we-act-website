import Link from "next/link";
import { ArrowLeft, ArrowRight, FileText, ShieldCheck } from "lucide-react";
import { buttonVariants } from "@/components/ui/button-variants";

const QUICK_ROUTES = [
  {
    href: "/verification-kyc",
    label: "Verification & KYC",
    detail: "CPV, physical KYC, due diligence & background checks",
  },
  {
    href: "/merchant-onboarding",
    label: "Merchant Onboarding",
    detail: "Payment gateway premises checks & third-party audits",
  },
  {
    href: "/field-it-support",
    label: "Field IT Support",
    detail: "Onsite engineers for laptops, desktops & printers",
  },
  {
    href: "/company-profile",
    label: "Company Profile (PDF)",
    detail: "Vendor empanelment credentials & ISO 9001:2015 scope",
  },
] as const;

export default function NotFound() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-[920px] px-5 py-16 sm:px-8 md:py-24">
        <div className="weact-card-elevated rounded-xl p-7 sm:p-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-3.5 py-1 text-xs font-medium text-accent-text">
            <ShieldCheck className="size-3.5" aria-hidden="true" />
            <span>WeAct Global • Page not found (404)</span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            This page could not be found.
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
            The link may have moved or been mistyped. Use one of the verified WeAct Global routes below to continue.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {QUICK_ROUTES.map((route) => (
              <Link
                key={route.href}
                href={route.href}
                className="group flex items-center justify-between gap-3 rounded-lg border border-border bg-surface p-4 transition-colors duration-150 hover:border-border-strong hover:bg-surface-elevated"
              >
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {route.label}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {route.detail}
                  </p>
                </div>
                <ArrowRight
                  className="size-4 shrink-0 text-accent-text transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border pt-6">
            <Link href="/" className={buttonVariants({ variant: "accent" })}>
              <ArrowLeft className="size-4" aria-hidden="true" />
              <span>Return to overview</span>
            </Link>
            <Link
              href="/company-profile"
              className={buttonVariants({ variant: "outline" })}
            >
              <FileText className="size-4" aria-hidden="true" />
              <span>Vendor empanelment PDF</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
