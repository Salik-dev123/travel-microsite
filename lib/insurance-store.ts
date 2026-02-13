"use client";

import { create } from "zustand";
import type { TripDetails, Traveler, Plan, CoverageDetails } from "@/types/insurance";
import type { SalikData } from "@/types/salik";

interface InsuranceState {
  destination: string;
  tripDetails: TripDetails | null;
  travelers: Traveler[];
  selectedPlan: Plan | null;
  coverage: CoverageDetails | null;
  salikData: SalikData;

  setDestination: (destination: string) => void;
  setTripDetails: (details: TripDetails) => void;
  setTravelers: (travelers: Traveler[]) => void;
  setSelectedPlan: (plan: Plan) => void;
  setCoverage: (coverage: CoverageDetails) => void;
}

export const useInsuranceStore = create<InsuranceState>((set) => ({
  destination: "",
  tripDetails: null,
  travelers: [],
  selectedPlan: null,
  coverage: null,
  salikData: {
    fullNameEnglish: "Ahmed Mohammed",
    dob: "1988-03-15",
    nationality: "UAE",
    gender: "Male",
    email: "ahmed.mohammed@email.com",
    phoneCountryCode: "971",
    phoneAreaCode: "50",
    phoneNumber: "1234567",
    city: 1,
  },

  setDestination: (destination) => set({ destination }),
  setTripDetails: (tripDetails) => set({ tripDetails }),
  setTravelers: (travelers) => set({ travelers }),
  setSelectedPlan: (selectedPlan) => set({ selectedPlan }),
  setCoverage: (coverage) => set({ coverage }),
}));
