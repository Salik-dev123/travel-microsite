"use client";

import { useState } from "react";
import { Plus, X, Calendar } from "lucide-react";
import { format } from "date-fns";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { useInsuranceStore } from "@/lib/insurance-store";
import type { Traveler } from "@/types/insurance";

export function TravelersStep() {
  const router = useRouter();
  const { salikData, setTravelers } = useInsuranceStore();

  const [travelers, setLocalTravelers] = useState<Traveler[]>([]);
  const [showMainForm, setShowMainForm] = useState(true);
  const [mainTraveler, setMainTraveler] = useState<Partial<Traveler>>({
    fullName: salikData?.fullNameEnglish || "John Smith",
    dateOfBirth: salikData?.dob ? new Date(salikData.dob) : new Date(1985, 5, 15),
    nationality: salikData?.nationality || "India",
    relation: "Self",
    gender: salikData?.gender || "Male",
  });
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTraveler, setNewTraveler] = useState<Partial<Traveler>>({
    fullName: "Partner",
    dateOfBirth: new Date(1990, 7, 1),
    nationality: "India",
    relation: "Spouse",
    gender: "Male",
  });

  const addMainTraveler = () => {
    if (mainTraveler.fullName) {
      const newMainTraveler = {
        ...mainTraveler,
        id: "1",
      } as Traveler;
      setLocalTravelers([newMainTraveler]);
      setShowMainForm(false);
    }
  };

  const addTraveler = () => {
    if (newTraveler.fullName) {
      setLocalTravelers([
        ...travelers,
        {
          ...newTraveler,
          id: Date.now().toString(),
        } as Traveler,
      ]);
      setNewTraveler({
        fullName: "",
        dateOfBirth: undefined,
        nationality: "India",
        relation: "Spouse",
        gender: "Male",
      });
      setShowAddForm(false);
    }
  };

  const removeTraveler = (id: string) => {
    setLocalTravelers(travelers.filter((t) => t.id !== id));
  };

  const handleContinue = () => {
    setTravelers(travelers);
    router.push("/coverage");
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <div className="flex flex-col gap-4">
        {showMainForm && (
          <Card className="p-4">
            <h3 className="font-medium mb-4 text-foreground">Primary Traveller</h3>

            <div className="flex flex-col gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Label className="text-sm text-muted-foreground">Full name</Label>
                </div>
                <Input
                  value={mainTraveler.fullName || ""}
                  onChange={(e) =>
                    setMainTraveler({ ...mainTraveler, fullName: e.target.value })
                  }
                  placeholder="Enter full name"
                  className={salikData?.fullNameEnglish ? "bg-orange-50/50" : ""}
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Enter the name as it appears on the passport
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Label className="text-sm text-muted-foreground">Date of birth</Label>
                </div>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !mainTraveler.dateOfBirth && "text-muted-foreground",
                        salikData?.dob && "bg-orange-50/50"
                      )}
                    >
                      <Calendar className="mr-2 h-4 w-4" />
                      {mainTraveler.dateOfBirth
                        ? format(mainTraveler.dateOfBirth, "dd/MM/yyyy")
                        : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 max-w-[400px]" align="start">
                    <CalendarComponent
                      mode="single"
                      selected={mainTraveler.dateOfBirth}
                      onSelect={(date) =>
                        setMainTraveler({ ...mainTraveler, dateOfBirth: date })
                      }
                      initialFocus
                      captionLayout="label"
                      fromYear={1930}
                      toYear={new Date().getFullYear()}
                      className="p-3 pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Label className="text-sm text-muted-foreground">
                    Select nationality
                  </Label>
                </div>
                <Select
                  value={mainTraveler.nationality}
                  onValueChange={(value) =>
                    setMainTraveler({ ...mainTraveler, nationality: value })
                  }
                >
                  <SelectTrigger
                    className={salikData?.nationality ? "bg-orange-50/50" : ""}
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="India">India</SelectItem>
                    <SelectItem value="UAE">UAE</SelectItem>
                    <SelectItem value="UK">UK</SelectItem>
                    <SelectItem value="USA">USA</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Label className="text-sm text-muted-foreground">Select gender</Label>
                </div>
                <Select
                  value={mainTraveler.gender}
                  onValueChange={(value) =>
                    setMainTraveler({ ...mainTraveler, gender: value })
                  }
                >
                  <SelectTrigger
                    className={salikData?.gender ? "bg-orange-50/50" : ""}
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Card className="p-3 bg-secondary">
                <p className="text-xs text-muted-foreground">
                  <strong>Note:</strong> The maximum age to obtain one of our travel
                  policies is 75.
                </p>
              </Card>

              <Button
                className="w-full bg-liva-orange hover:bg-orange-600 text-primary-foreground"
                onClick={addMainTraveler}
                disabled={!mainTraveler.fullName}
              >
                Add Primary Traveller
              </Button>
            </div>
          </Card>
        )}

        {travelers.map((traveler, index) => (
          <Card key={traveler.id} className="p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-medium text-foreground">
                {index === 0 ? "Primary Traveler" : traveler.fullName}
              </h3>
              {index > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeTraveler(traveler.id)}
                >
                  <X className="w-4 h-4" />
                </Button>
              )}
            </div>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <div>Nationality: {traveler.nationality}</div>
              <div>Relation: {traveler.relation}</div>
              <div>Gender: {traveler.gender}</div>
            </div>
          </Card>
        ))}

        {showAddForm ? (
          <Card className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium text-foreground">Add Traveller</h3>
              <Button variant="ghost" size="sm" onClick={() => setShowAddForm(false)}>
                <X className="w-4 h-4" />
              </Button>
            </div>

            <div className="flex flex-col gap-4">
              <div>
                <Label className="text-sm text-muted-foreground">Full name</Label>
                <Input
                  value={newTraveler.fullName || ""}
                  onChange={(e) =>
                    setNewTraveler({ ...newTraveler, fullName: e.target.value })
                  }
                  placeholder="Partner"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Enter the name as it appears on the passport
                </p>
              </div>

              <div>
                <Label className="text-sm text-muted-foreground">Date of birth</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !newTraveler.dateOfBirth && "text-muted-foreground"
                      )}
                    >
                      <Calendar className="mr-2 h-4 w-4" />
                      {newTraveler.dateOfBirth
                        ? format(newTraveler.dateOfBirth, "dd/MM/yyyy")
                        : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 max-w-[400px]" align="start">
                    <CalendarComponent
                      mode="single"
                      selected={newTraveler.dateOfBirth}
                      onSelect={(date) =>
                        setNewTraveler({ ...newTraveler, dateOfBirth: date })
                      }
                      initialFocus
                      captionLayout="label"
                      fromYear={1930}
                      toYear={new Date().getFullYear()}
                      className="p-3 pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div>
                <Label className="text-sm text-muted-foreground">
                  Select nationality
                </Label>
                <Select
                  value={newTraveler.nationality}
                  onValueChange={(value) =>
                    setNewTraveler({ ...newTraveler, nationality: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="India">India</SelectItem>
                    <SelectItem value="UAE">UAE</SelectItem>
                    <SelectItem value="UK">UK</SelectItem>
                    <SelectItem value="USA">USA</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-sm text-muted-foreground">
                  Select relation to primary traveller
                </Label>
                <Select
                  value={newTraveler.relation}
                  onValueChange={(value) =>
                    setNewTraveler({ ...newTraveler, relation: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Spouse">Spouse</SelectItem>
                    <SelectItem value="Child">Child</SelectItem>
                    <SelectItem value="Parent">Parent</SelectItem>
                    <SelectItem value="Sibling">Sibling</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-sm text-muted-foreground">Select gender</Label>
                <Select
                  value={newTraveler.gender}
                  onValueChange={(value) =>
                    setNewTraveler({ ...newTraveler, gender: value })
                  }
                >
                  <SelectTrigger className="border-liva-orange">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Card className="p-3 bg-secondary">
                <p className="text-xs text-muted-foreground">
                  <strong>Note:</strong> The maximum age to obtain one of our travel
                  policies is 75.
                </p>
              </Card>

              <Button
                className="w-full bg-liva-orange hover:bg-orange-600 text-primary-foreground"
                onClick={addTraveler}
              >
                Add
              </Button>
            </div>
          </Card>
        ) : (
          <Button
            variant="outline"
            className="w-full border-dashed border-liva-orange text-liva-orange hover:bg-liva-orange-light"
            onClick={() => setShowAddForm(true)}
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Traveller
          </Button>
        )}

        {travelers.length > 0 && (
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
