import { Card } from "@/components/ui/card";
import {
  formatMemory,
  formatNotesHours,
  formatUsd,
  getPlans,
  type Plan,
} from "@/lib/copper/catalog";
import { cn } from "@/lib/utils";

function rows(plan: Plan) {
  return [
    ["Monthly price", `${formatUsd(plan.monthlyUsd)}/month`],
    ["Annual price", `${formatUsd(plan.annualUsd)}/year`],
    ["Memory kept", formatMemory(plan.memoryDays)],
    ["Notes recording", formatNotesHours(plan.notesHoursPerMonth)],
    ["Refined answers", plan.refinedAnswers ? "Included" : "Not included"],
  ];
}

export function PlusSection() {
  return (
    <section
      data-testid="plus-pricing"
      id="plus"
      className="scroll-mt-16 py-16"
    >
      <div className="mx-auto max-w-5xl px-4">
        <h2 className="font-heading text-3xl font-bold">
          Free, or go further with Copper Plus
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {getPlans().map((plan) => {
            const plus = plan.id === "copper-plus";
            return (
              <Card
                key={plan.id}
                className={cn(
                  "gap-4 p-6",
                  plus && "border-primary bg-primary/10 border-2",
                )}
              >
                <h3 className="font-heading text-2xl font-semibold">
                  {plan.name}
                </h3>
                <dl className="flex flex-col gap-3">
                  {rows(plan).map(([label, value]) => (
                    <div
                      key={label}
                      className="flex justify-between gap-4 border-b pb-2 last:border-b-0"
                    >
                      <dt className="text-muted-foreground">{label}</dt>
                      <dd className="font-medium">{value}</dd>
                    </div>
                  ))}
                </dl>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
