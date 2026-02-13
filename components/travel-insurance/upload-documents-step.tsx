"use client";

import { useState } from "react";
import { Upload, FileText, CheckCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useInsuranceStore } from "@/lib/insurance-store";

export function UploadDocumentsStep() {
  const router = useRouter();
  const { travelers } = useInsuranceStore();

  const [uploadedDocuments, setUploadedDocuments] = useState<
    Record<string, boolean>
  >({});

  const handleFileUpload = (travelerId: string) => {
    setUploadedDocuments((prev) => ({
      ...prev,
      [travelerId]: true,
    }));
  };

  const primaryTraveler = travelers[0];
  const isPrimaryDocumentUploaded = uploadedDocuments[primaryTraveler?.id];

  const handleContinue = () => {
    router.push("/summary");
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="px-6">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold mb-2 text-foreground">
            Upload Documents
          </h2>
          <p className="text-muted-foreground">
            Please upload Emirates ID for primary traveler
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {primaryTraveler && (
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-primary font-semibold text-sm">
                      {primaryTraveler.fullName[0]}
                    </span>
                  </div>
                  <div>
                    <div className="font-medium text-foreground">
                      {primaryTraveler.fullName}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Primary Traveler - Emirates ID Required
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {isPrimaryDocumentUploaded ? (
                    <div className="flex items-center gap-2 text-green-600">
                      <CheckCircle className="w-5 h-5" />
                      <span className="text-sm font-medium">Uploaded</span>
                    </div>
                  ) : (
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-primary text-primary hover:bg-primary/5"
                      onClick={() => handleFileUpload(primaryTraveler.id)}
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      Upload
                    </Button>
                  )}
                </div>
              </div>

              {isPrimaryDocumentUploaded && (
                <div className="mt-3 p-3 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center gap-2 text-green-700">
                    <FileText className="w-4 h-4" />
                    <span className="text-sm">
                      emirates_id_
                      {primaryTraveler.fullName
                        .toLowerCase()
                        .replace(" ", "_")}
                      .pdf
                    </span>
                  </div>
                </div>
              )}
            </Card>
          )}
        </div>

        <div className="mt-8">
          <Button
            className="w-full"
            onClick={handleContinue}
            disabled={!isPrimaryDocumentUploaded}
          >
            Continue to Policy Summary
          </Button>
        </div>

        {!isPrimaryDocumentUploaded && (
          <p className="text-center text-sm text-muted-foreground mt-3">
            Please upload Emirates ID for the primary traveler to continue
          </p>
        )}
      </div>
    </div>
  );
}
