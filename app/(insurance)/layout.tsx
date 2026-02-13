"use client";

import { usePathname } from "next/navigation";
import { Header } from "@/components/travel-insurance/header";
import { ProgressBar } from "@/components/travel-insurance/progress-bar";
import { Footer } from "@/components/travel-insurance/footer";

const stepRoutes = [
  "/quote",
  "/travellers",
  "/coverage",
  "/addons",
  "/payment",
  "/documents",
  "/summary",
];

export default function InsuranceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const currentStepIndex = stepRoutes.indexOf(pathname);
  const isFirstStep = currentStepIndex === 0;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header showBack={!isFirstStep} />
      <ProgressBar
        currentStep={currentStepIndex + 1}
        totalSteps={stepRoutes.length}
      />
      <main className="flex-1 pb-8">{children}</main>
      <Footer />
    </div>
  );
}
