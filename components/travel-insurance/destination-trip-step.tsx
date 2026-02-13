"use client";

import { useState } from "react";
import { Globe, MapPin, ChevronRight, Calendar, Info } from "lucide-react";
import { format } from "date-fns";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { useInsuranceStore } from "@/lib/insurance-store";

const destinations = [
  {
    id: "worldwide",
    title: "Worldwide",
    icon: Globe,
  },
  {
    id: "worldwide-exclude",
    title: "Worldwide excluding USA and Canada",
    icon: MapPin,
  },
];

export function DestinationTripStep() {
  const router = useRouter();
  const { setDestination, setTripDetails } = useInsuranceStore();

  const [selectedDestination, setSelectedDestination] = useState<string>("");
  const [tripType, setTripType] = useState<"single" | "multiple">("single");
  const [startDate, setStartDate] = useState<Date | undefined>(new Date());
  const [endDate, setEndDate] = useState<Date | undefined>(undefined);

  const handleContinue = () => {
    if (selectedDestination) {
      setDestination(selectedDestination);
      setTripDetails({ tripType, startDate, endDate });
      router.push("/travellers");
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-2 text-foreground">
        Tell us about your trip
      </h2>

      <div className="mt-8 flex flex-col gap-6">
        <div>
          <h3 className="text-sm font-medium text-muted-foreground mb-4">
            DESTINATION
          </h3>

          <div className="flex flex-col gap-3">
            {destinations.map((destination) => {
              const Icon = destination.icon;
              return (
                <Card
                  key={destination.id}
                  className={cn(
                    "p-4 cursor-pointer border-2 transition-all hover:border-liva-orange/50",
                    selectedDestination === destination.id
                      ? "border-liva-orange bg-liva-orange-light"
                      : "border-border"
                  )}
                  onClick={() => setSelectedDestination(destination.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Icon className="w-6 h-6 text-muted-foreground" />
                      <span className="font-medium text-foreground">
                        {destination.title}
                      </span>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-4">
            <Label className="text-sm font-medium text-muted-foreground">
              TRIP TYPE
            </Label>
            <Info className="w-4 h-4 text-liva-orange" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button
              variant={tripType === "single" ? "default" : "outline"}
              className={cn(
                "h-12",
                tripType === "single"
                  ? "bg-liva-orange hover:bg-orange-600 text-primary-foreground"
                  : ""
              )}
              onClick={() => setTripType("single")}
            >
              Single
            </Button>
            <Button
              variant={tripType === "multiple" ? "default" : "outline"}
              className={cn(
                "h-12",
                tripType === "multiple"
                  ? "bg-liva-orange hover:bg-orange-600 text-primary-foreground"
                  : ""
              )}
              onClick={() => setTripType("multiple")}
            >
              {"Multiple (Annual)"}
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div>
            <Label className="text-sm text-muted-foreground">Start Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !startDate && "text-muted-foreground"
                  )}
                >
                  <Calendar className="mr-2 h-4 w-4" />
                  {startDate ? (
                    format(startDate, "dd/MM/yyyy")
                  ) : (
                    <span>Pick a date</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <CalendarComponent
                  mode="single"
                  selected={startDate}
                  onSelect={setStartDate}
                  initialFocus
                  className="p-3 pointer-events-auto"
                />
              </PopoverContent>
            </Popover>
          </div>

          <div>
            <Label className="text-sm text-muted-foreground">End Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !endDate && "text-muted-foreground"
                  )}
                >
                  <Calendar className="mr-2 h-4 w-4" />
                  {endDate ? (
                    format(endDate, "dd/MM/yyyy")
                  ) : (
                    <span>Pick a date</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <CalendarComponent
                  mode="single"
                  selected={endDate}
                  onSelect={setEndDate}
                  initialFocus
                  className="p-3 pointer-events-auto"
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>

        <Card className="p-4 bg-secondary">
          <p className="text-sm text-muted-foreground">
            Single trip covers a trip of maximum 180 days.
          </p>
        </Card>

        <div className="p-4 bg-liva-blue-light rounded-lg">
          <p className="text-sm text-muted-foreground">
            {"By continuing, you confirm you're not travelling to any "}
            <span className="text-liva-blue font-medium cursor-pointer hover:underline">
              sanctioned countries
            </span>
            .
          </p>
        </div>

        <Card className="p-4 bg-liva-blue-light">
          <p className="text-sm text-muted-foreground">
            <strong>Note:</strong> Travellers need to be UAE residents to apply.
            Your trip should also start and end in the UAE.
          </p>
        </Card>

        {selectedDestination && (
          <Button
            className="w-full bg-liva-orange hover:bg-orange-600 text-primary-foreground"
            onClick={handleContinue}
          >
            Continue
          </Button>
        )}
      </div>
    </div>
  );
}
