"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Plus,
  Plane,
  Shield,
  Heart,
  UserCheck,
  Download,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { useInsuranceStore } from "@/lib/insurance-store";

const coverageItems = [
  {
    id: "travel-inconvenience",
    title: "Travel Inconvenience Cover",
    icon: Plane,
    included: true,
    addOnPrice: 50,
  },
  {
    id: "accident-death",
    title: "Accident and Death Benefits",
    icon: Shield,
    included: true,
    addOnPrice: 75,
  },
  {
    id: "liability-legal",
    title: "Liability and Legal Expenses",
    icon: UserCheck,
    included: true,
    addOnPrice: 45,
  },
  {
    id: "medical-expenses",
    title: "Medical and Related Expenses",
    icon: Heart,
    included: true,
    addOnPrice: 85,
  },
];

export function CoverageStep() {
  const router = useRouter();
  const { travelers, setCoverage } = useInsuranceStore();

  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [showPremiumSummary, setShowPremiumSummary] = useState(false);

  const selectedCoverage = [
    "travel-inconvenience",
    "accident-death",
    "liability-legal",
    "medical-expenses",
  ];

  const toggleExpanded = (item: string) => {
    setExpandedItems((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const toggleAddOn = (itemId: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(itemId)
        ? prev.filter((id) => id !== itemId)
        : [...prev, itemId]
    );
  };

  const calculateTotalPrice = () => {
    const basePrice = 301.94;
    const addOnPrice = selectedAddOns.reduce((total, addonId) => {
      const item = coverageItems.find((ci) => ci.id === addonId);
      return total + (item?.addOnPrice || 0);
    }, 0);
    return basePrice + addOnPrice;
  };

  const handleContinue = () => {
    setCoverage({
      selectedCoverage,
      totalPrice: calculateTotalPrice(),
    });
    router.push("/payment");
  };

  const handleDownloadQuote = () => {
    // Simulate download functionality
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="text-center py-6" />

      <div className="px-6">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold mb-1 text-foreground">Holiday</h2>
          <p className="text-muted-foreground">
            Cover for {travelers.length} traveller
            {travelers.length > 1 ? "s" : ""}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {coverageItems.map((item) => {
            const Icon = item.icon;
            const isExpanded = expandedItems.includes(item.id);
            return (
              <Collapsible key={item.id}>
                <Card className="overflow-hidden">
                  <CollapsibleTrigger
                    className="w-full p-4 flex items-center justify-between hover:bg-secondary transition-colors"
                    onClick={() => toggleExpanded(item.id)}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-liva-orange" />
                      <span className="font-medium text-left text-foreground">
                        {item.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant={
                          selectedAddOns.includes(item.id)
                            ? "default"
                            : "outline"
                        }
                        size="sm"
                        className={
                          selectedAddOns.includes(item.id)
                            ? "bg-liva-orange hover:bg-orange-600 text-primary-foreground"
                            : "border-liva-orange text-liva-orange hover:bg-liva-orange-light"
                        }
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleAddOn(item.id);
                        }}
                      >
                        <Plus className="w-3 h-3 mr-1" />
                        AED {item.addOnPrice}
                      </Button>
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-muted-foreground" />
                      )}
                    </div>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="px-4 pb-4">
                    <p className="text-sm text-muted-foreground">
                      Coverage details for {item.title.toLowerCase()} would be
                      displayed here.
                    </p>
                  </CollapsibleContent>
                </Card>
              </Collapsible>
            );
          })}
        </div>

        <Card className="p-4 bg-secondary mb-6 mt-6">
          <div
            className="flex items-center justify-between cursor-pointer"
            onClick={() => setShowPremiumSummary(!showPremiumSummary)}
          >
            <span className="font-medium text-foreground">Total price</span>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                {"(Incl. VAT)"}
              </span>
              <span className="font-bold text-lg text-foreground">
                AED {calculateTotalPrice().toFixed(2)}
              </span>
              {showPremiumSummary ? (
                <ChevronUp className="w-4 h-4 text-muted-foreground" />
              ) : (
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
              )}
            </div>
          </div>

          {showPremiumSummary && (
            <div className="mt-4 pt-4 border-t flex flex-col gap-2">
              <div className="flex justify-between text-sm">
                <span className="text-foreground">Policy Premium</span>
                <span className="text-foreground">AED 319.50</span>
              </div>
              <div className="flex justify-between text-sm text-green-600">
                <span>Discount</span>
                <span>- AED 31.94</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-foreground">5% Value Added Tax</span>
                <span className="text-foreground">AED 14.38</span>
              </div>
            </div>
          )}
        </Card>

        <div className="flex gap-3 mb-6">
          <Button
            variant="outline"
            className="flex-1 border-primary text-primary hover:bg-primary/10"
            onClick={handleDownloadQuote}
          >
            <Download className="w-4 h-4 mr-2" />
            Download Quote
          </Button>
          <Button
            className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
            onClick={handleContinue}
          >
            Get it now
          </Button>
        </div>
      </div>
    </div>
  );
}
