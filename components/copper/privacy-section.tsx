import { getPrivacySummary } from "@/lib/copper/catalog";

export function PrivacySection() {
  const privacy = getPrivacySummary();
  return (
    <section
      data-testid="privacy-summary"
      id="privacy"
      className="bg-accent/15 scroll-mt-16 py-16"
    >
      <div className="mx-auto max-w-3xl px-4">
        <h2 className="font-heading text-3xl font-bold">
          Your privacy, in plain words
        </h2>
        <p className="text-muted-foreground mt-2">
          How Copper handles your recordings under our {privacy.policy} privacy
          policy.
        </p>
        <ul className="mt-6 flex list-disc flex-col gap-3 pl-5">
          {privacy.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
