"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Badge } from "@/components/ui/badge";
import { useInsuranceStore } from "@/lib/insurance-store";
import type { Plan } from "@/types/insurance";

const plans: Plan[] = [
  {
    id: "holiday",
    name: "HOLIDAY TRAVEL",
    type: "Cheapest cover",
    price: 255.15,
    discountText: "VAT inclusive | 10% Discount Applied",
    badge: "Cheapest cover",
    coverageItems: [
      "Personal Accident Benefits",
      "Personal Baggage",
      "Delayed Baggage",
      "Personal Liability",
      "Legal Expenses",
      "Cancellation/ Curtailment",
      "Missed departure & Connections",
    ],
  },
  {
    id: "executive",
    name: "EXECUTIVE TRAVEL",
    type: "Premium cover",
    price: 382.2,
    discountText: "VAT inclusive | 10% Discount Applied",
    coverageItems: [
      "Cancellation/ Curtailment",
      "Missed departure & Connections",
      "Travel Delay/ Trip Abandonment",
      "Personal Baggage",
      "Delayed Baggage",
      "Passport, Money & Credit Card",
      "Home Contents Burglary",
    ],
  },
];

const benefitDescriptions: Record<string, string> = {
  "Personal Accident Benefits":
    "Coverage for accidental injury, permanent disablement, or death while traveling. Includes medical expenses and compensation for dependents.",
  "Personal Baggage":
    "Protection against loss, theft, or damage to personal belongings during travel. Covers luggage, clothing, and personal items up to specified limits.",
  "Delayed Baggage":
    "Compensation for essential items purchased when baggage is delayed for more than 12 hours. Covers toiletries, clothing, and necessities.",
  "Personal Liability":
    "Coverage for legal liability to third parties for bodily injury or property damage caused accidentally during your trip.",
  "Legal Expenses":
    "Coverage for legal costs and expenses arising from accidents, disputes, or legal proceedings while traveling abroad.",
  "Cancellation/ Curtailment":
    "Reimbursement for non-refundable trip costs if you need to cancel before departure or cut short your trip due to covered reasons.",
  "Missed departure & Connections":
    "Coverage for additional travel and accommodation costs when you miss your departure or connecting flight due to covered reasons.",
  "Travel Delay/ Trip Abandonment":
    "Compensation for additional expenses when your trip is delayed for specified periods or needs to be abandoned due to covered circumstances.",
  "Passport, Money & Credit Card":
    "Coverage for emergency replacement of lost or stolen passport, cash, and credit cards, including emergency cash advances.",
  "Home Contents Burglary":
    "Protection for your home contents against burglary while you are away on your insured trip for more than 48 hours.",
};

export function PlansStep() {
  const router = useRouter();
  const { travelers, setSelectedPlan } = useInsuranceStore();
  const [expandedPlans, setExpandedPlans] = useState<Record<string, boolean>>({});
  const [expandedBenefits, setExpandedBenefits] = useState<Record<string, boolean>>({});

  const toggleBenefits = (planId: string) => {
    setExpandedPlans((prev) => ({
      ...prev,
      [planId]: !prev[planId],
    }));
  };

  const toggleBenefit = (planId: string, benefit: string) => {
    const key = `${planId}-${benefit}`;
    setExpandedBenefits((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSelectPlan = (plan: Plan) => {
    setSelectedPlan(plan);
    router.push("/addons");
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-semibold text-foreground mb-2">
          Select your coverage
        </h1>
        <p className="text-muted-foreground">{travelers.length} included</p>
      </div>

      <div className="flex flex-col gap-6">
        {plans.map((plan) => (
          <Card key={plan.id} className="border-2 hover:shadow-lg transition-shadow">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-liva-orange mb-1">
                    {plan.name}
                  </h3>
                  {plan.badge && (
                    <Badge
                      variant="secondary"
                      className="bg-liva-orange/10 text-liva-orange text-xs"
                    >
                      {plan.badge}
                    </Badge>
                  )}
                </div>
              </div>

              <div className="mb-6">
                <div className="text-3xl font-bold text-foreground mb-1">
                  AED {plan.price}
                </div>
                <p className="text-sm text-muted-foreground">{plan.discountText}</p>
              </div>

              <Button
                className="w-full bg-liva-orange hover:bg-liva-orange/90 text-primary-foreground font-medium py-3 mb-6"
                onClick={() => handleSelectPlan(plan)}
              >
                Buy now
              </Button>

              <Collapsible
                open={expandedPlans[plan.id]}
                onOpenChange={() => toggleBenefits(plan.id)}
              >
                <CollapsibleTrigger asChild>
                  <Button
                    variant="ghost"
                    className="w-full justify-between p-0 h-auto text-sm text-muted-foreground hover:text-foreground"
                  >
                    <span>View benefits</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        expandedPlans[plan.id] ? "rotate-180" : ""
                      }`}
                    />
                  </Button>
                </CollapsibleTrigger>
                <CollapsibleContent className="mt-4">
                  <div className="flex flex-col gap-2">
                    {plan.coverageItems.map((item, index) => (
                      <Collapsible key={index}>
                        <CollapsibleTrigger
                          className="flex items-center justify-between w-full p-3 text-left bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors"
                          onClick={() => toggleBenefit(plan.id, item)}
                        >
                          <span className="text-sm font-medium text-foreground">
                            {item}
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${
                              expandedBenefits[`${plan.id}-${item}`]
                                ? "rotate-180"
                                : ""
                            }`}
                          />
                        </CollapsibleTrigger>
                        <CollapsibleContent className="px-3 py-2">
                          <p className="text-xs text-muted-foreground">
                            {benefitDescriptions[item] ||
                              `Coverage details for ${item.toLowerCase()} protection.`}
                          </p>
                        </CollapsibleContent>
                      </Collapsible>
                    ))}
                  </div>
                </CollapsibleContent>
              </Collapsible>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
