"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Shield, Globe, Clock } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";

const features = [
  {
    icon: Shield,
    title: "Comprehensive Coverage",
    description:
      "Medical expenses, trip cancellation, and emergency assistance",
  },
  {
    icon: Globe,
    title: "Worldwide Protection",
    description: "Travel anywhere with confidence and peace of mind",
  },
  {
    icon: Clock,
    title: "Instant Coverage",
    description: "Get insured in minutes with our fast, digital process",
  },
];

export function LandingPageContent() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-orange-100 text-foreground px-4 py-4 shadow-lg">
        <div className="flex items-center justify-center max-w-md mx-auto">
          <Image
            src="/liva-logo.png"
            alt="LIVA Insurance"
            width={120}
            height={48}
            className="h-12 w-auto"
            priority
          />
        </div>
      </header>

      {/* Hero Section */}
      <section className="px-6 pt-12 pb-6 max-w-md mx-auto text-center">
        <h1 className="text-4xl font-bold mb-4 text-foreground text-balance">
          Travel with Confidence
        </h1>
        <p className="text-lg text-muted-foreground mb-8 text-pretty">
          Secure your journey with LIVA Travel Insurance. Comprehensive coverage
          that travels with you.
        </p>
        <Button
          size="lg"
          className="bg-liva-orange hover:bg-orange-600 text-primary-foreground px-8 py-6 text-lg"
          onClick={() => router.push("/quote")}
        >
          Get a Quote Now
        </Button>
      </section>

      {/* Features Section */}
      <section className="px-6 pt-6 pb-12 max-w-md mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-center text-foreground">
          Why Choose LIVA?
        </h2>
        <div className="flex flex-col gap-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="p-4 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="bg-orange-100 p-3 rounded-lg">
                    <Icon className="w-6 h-6 text-liva-orange" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1 text-foreground">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-6 px-6 text-center text-sm text-muted-foreground">
        <p>{"© 2024 LIVA Insurance. All rights reserved."}</p>
      </footer>
    </div>
  );
}
