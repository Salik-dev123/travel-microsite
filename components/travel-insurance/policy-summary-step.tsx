"use client";

import {
  CheckCircle,
  FileText,
  MapPin,
  Users,
  Download,
} from "lucide-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useInsuranceStore } from "@/lib/insurance-store";

export function PolicySummaryStep() {
  const { destination, tripDetails, travelers, coverage } = useInsuranceStore();

  const handleComplete = () => {
    // Policy completed
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="px-6">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold mb-2 text-foreground">
            Policy Summary
          </h2>
          <p className="text-muted-foreground">
            Your travel insurance has been processed
          </p>
        </div>

        {/* Policy Number */}
        <Card className="p-4 mb-6 bg-primary/10 border-primary">
          <div className="text-center">
            <div className="text-sm text-primary font-medium mb-1">
              Policy Number
            </div>
            <div className="text-lg font-bold text-primary">
              TI-{Date.now().toString().slice(-8)}
            </div>
          </div>
        </Card>

        {/* Trip Details */}
        <Card className="p-4 mb-4">
          <h3 className="font-semibold mb-3 flex items-center text-foreground">
            <MapPin className="w-4 h-4 mr-2 text-primary" />
            Trip Details
          </h3>
          <div className="flex flex-col gap-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Destination:</span>
              <span className="font-medium text-foreground">{destination}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Trip Type:</span>
              <span className="font-medium text-foreground">
                {tripDetails?.tripType}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Departure:</span>
              <span className="font-medium text-foreground">
                {tripDetails?.startDate
                  ? format(tripDetails.startDate, "dd/MM/yyyy")
                  : "N/A"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Return:</span>
              <span className="font-medium text-foreground">
                {tripDetails?.endDate
                  ? format(tripDetails.endDate, "dd/MM/yyyy")
                  : "N/A"}
              </span>
            </div>
          </div>
        </Card>

        {/* Travelers */}
        <Card className="p-4 mb-4">
          <h3 className="font-semibold mb-3 flex items-center text-foreground">
            <Users className="w-4 h-4 mr-2 text-primary" />
            {"Travelers ("}{travelers.length}{")"}
          </h3>
          <div className="flex flex-col gap-3">
            {travelers.map((traveler, index) => (
              <div
                key={traveler.id}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-primary font-semibold text-xs">
                      {traveler.fullName[0]}
                    </span>
                  </div>
                  <div>
                    <div className="font-medium text-sm text-foreground">
                      {traveler.fullName}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {index === 0 ? "Primary" : traveler.relation}
                    </div>
                  </div>
                </div>
                <CheckCircle className="w-4 h-4 text-green-600" />
              </div>
            ))}
          </div>
        </Card>

        {/* Coverage Details */}
        <Card className="p-4 mb-4">
          <h3 className="font-semibold mb-3 flex items-center text-foreground">
            <FileText className="w-4 h-4 mr-2 text-primary" />
            Coverage
          </h3>
          <div className="flex flex-col gap-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-foreground">
                Travel Inconvenience Cover
              </span>
              <CheckCircle className="w-4 h-4 text-green-600" />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-foreground">
                Accident and Death Benefits
              </span>
              <CheckCircle className="w-4 h-4 text-green-600" />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-foreground">
                Liability and Legal Expenses
              </span>
              <CheckCircle className="w-4 h-4 text-green-600" />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-foreground">
                Medical and Related Expenses
              </span>
              <CheckCircle className="w-4 h-4 text-green-600" />
            </div>
          </div>
        </Card>

        {/* Total Amount */}
        <Card className="p-4 mb-6 bg-secondary">
          <div className="flex justify-between items-center">
            <span className="font-semibold text-foreground">
              Total Premium
            </span>
            <span className="text-lg font-bold text-foreground">
              AED {coverage?.totalPrice?.toFixed(2) ?? "0.00"}
            </span>
          </div>
          <div className="text-xs text-muted-foreground mt-1">
            {"(Inclusive of VAT)"}
          </div>
        </Card>

        {/* Download Policy Button */}
        <div className="text-center mb-4">
          <Button className="w-full" onClick={handleComplete}>
            <Download className="w-4 h-4 mr-2" />
            Download Policy Document
          </Button>
        </div>

        <div className="text-center mt-4">
          <p className="text-xs text-muted-foreground">
            A copy of your policy will be sent to your email
          </p>
        </div>
      </div>
    </div>
  );
}
