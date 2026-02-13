export interface TripDetails {
  tripType: "single" | "multiple";
  startDate: Date | undefined;
  endDate: Date | undefined;
}

export interface Traveler {
  id: string;
  fullName: string;
  dateOfBirth: Date | undefined;
  nationality: string;
  relation: string;
  gender: string;
}

export interface Plan {
  id: string;
  name: string;
  type: string;
  price: number;
  discountText: string;
  coverageItems: string[];
  badge?: string;
}

export interface CoverageDetails {
  selectedCoverage: string[];
  totalPrice: number;
}
