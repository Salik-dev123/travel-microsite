import { CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/card";

export function SalikDataInfo() {
  const autoFilledFields = [
    "Full Name",
    "Date of Birth",
    "Nationality",
    "Gender",
    "Email",
    "Phone Number",
    "City",
  ];

  return (
    <Card className="p-4 bg-orange-50 border-orange-200 mb-6">
      <div className="flex items-start gap-3">
        <CheckCircle2 className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
        <div>
          <h3 className="font-semibold text-foreground mb-2">
            Details Auto-filled from Salik
          </h3>
          <p className="text-sm text-muted-foreground mb-3">
            These details were automatically filled from your Salik profile. You
            can edit them if needed.
          </p>
          <div className="grid grid-cols-2 gap-2">
            {autoFilledFields.map((field) => (
              <div
                key={field}
                className="flex items-center gap-2 text-sm text-foreground"
              >
                <CheckCircle2 className="w-4 h-4 text-orange-600" />
                <span>{field}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}
