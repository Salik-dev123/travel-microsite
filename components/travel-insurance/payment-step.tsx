"use client";

import { useState } from "react";
import { CreditCard, Lock, Shield } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useInsuranceStore } from "@/lib/insurance-store";

export function PaymentStep() {
  const router = useRouter();
  const { travelers, coverage, salikData } = useInsuranceStore();

  const formatPhoneNumber = () => {
    if (
      salikData?.phoneCountryCode &&
      salikData?.phoneAreaCode &&
      salikData?.phoneNumber
    ) {
      return `+${salikData.phoneCountryCode} ${salikData.phoneAreaCode} ${salikData.phoneNumber}`;
    }
    return "";
  };

  const [cardDetails, setCardDetails] = useState({
    cardNumber: "4242 4242 4242 4242",
    expiryMonth: "12",
    expiryYear: "2028",
    cvv: "123",
    cardholderName: "John Doe",
    email: salikData?.email || "john.doe@example.com",
    phoneNumber: formatPhoneNumber(),
    address: "123 Main Street",
    city: salikData?.city ? String(salikData.city) : "Dubai",
    country: "UAE",
    postalCode: "12345",
  });

  const handleInputChange = (field: string, value: string) => {
    setCardDetails((prev) => ({ ...prev, [field]: value }));
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts: string[] = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(" ");
    } else {
      return v;
    }
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value);
    if (formatted.length <= 19) {
      handleInputChange("cardNumber", formatted);
    }
  };

  const handlePayment = () => {
    // Simulate payment processing
    setTimeout(() => {
      router.push("/documents");
    }, 2000);
  };

  const totalPrice = coverage?.totalPrice ?? 0;

  return (
    <div className="max-w-lg mx-auto p-6">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <Shield className="w-8 h-8 text-primary mr-2" />
          <h1 className="text-2xl font-bold text-foreground">Secure Payment</h1>
        </div>
        <p className="text-muted-foreground">
          Complete your travel insurance purchase
        </p>
      </div>

      {/* Order Summary */}
      <Card className="p-4 mb-6 bg-muted/30">
        <h3 className="font-semibold mb-3 text-foreground">Order Summary</h3>
        <div className="flex flex-col gap-2 text-sm">
          <div className="flex justify-between">
            <span className="text-foreground">
              Travel Insurance - Holiday
            </span>
            <span className="text-foreground">
              AED {totalPrice.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-foreground">
              Travelers: {travelers.length}
            </span>
            <span></span>
          </div>
          <div className="border-t pt-2 flex justify-between font-semibold">
            <span className="text-foreground">Total Amount</span>
            <span className="text-foreground">
              AED {totalPrice.toFixed(2)}
            </span>
          </div>
        </div>
      </Card>

      {/* Payment Form */}
      <Card className="p-6">
        <div className="flex items-center mb-6">
          <CreditCard className="w-5 h-5 text-primary mr-2" />
          <h3 className="font-semibold text-foreground">Payment Details</h3>
          <Lock className="w-4 h-4 text-muted-foreground ml-auto" />
        </div>

        <div className="flex flex-col gap-4">
          {/* Card Number */}
          <div>
            <Label htmlFor="cardNumber">Card Number</Label>
            <Input
              id="cardNumber"
              placeholder="1234 5678 9012 3456"
              value={cardDetails.cardNumber}
              onChange={handleCardNumberChange}
              className="font-mono"
              maxLength={19}
            />
          </div>

          {/* Expiry and CVV */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label htmlFor="expiryMonth">Month</Label>
              <Select
                value={cardDetails.expiryMonth}
                onValueChange={(value) =>
                  handleInputChange("expiryMonth", value)
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 12 }, (_, i) => (
                    <SelectItem
                      key={i + 1}
                      value={String(i + 1).padStart(2, "0")}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="expiryYear">Year</Label>
              <Select
                value={cardDetails.expiryYear}
                onValueChange={(value) =>
                  handleInputChange("expiryYear", value)
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 10 }, (_, i) => (
                    <SelectItem key={2024 + i} value={String(2024 + i)}>
                      {2024 + i}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="cvv">CVV</Label>
              <Input
                id="cvv"
                placeholder="123"
                value={cardDetails.cvv}
                onChange={(e) =>
                  handleInputChange(
                    "cvv",
                    e.target.value.replace(/\D/g, "").slice(0, 4)
                  )
                }
                className="font-mono"
                maxLength={4}
              />
            </div>
          </div>

          {/* Cardholder Name */}
          <div>
            <Label htmlFor="cardholderName">Cardholder Name</Label>
            <Input
              id="cardholderName"
              placeholder="John Doe"
              value={cardDetails.cardholderName}
              onChange={(e) =>
                handleInputChange("cardholderName", e.target.value)
              }
            />
          </div>

          {/* Email */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Label htmlFor="email">Email Address</Label>
            </div>
            <Input
              id="email"
              type="email"
              placeholder="john.doe@example.com"
              value={cardDetails.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              className={salikData?.email ? "bg-orange-50/50" : ""}
            />
          </div>

          {/* Phone Number */}
          {salikData?.phoneNumber && (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Label htmlFor="phoneNumber">Phone Number</Label>
              </div>
              <Input
                id="phoneNumber"
                type="tel"
                placeholder="+971 50 1234567"
                value={cardDetails.phoneNumber}
                onChange={(e) =>
                  handleInputChange("phoneNumber", e.target.value)
                }
                className="bg-orange-50/50"
              />
            </div>
          )}

          {/* Billing Address */}
          <div className="flex flex-col gap-4">
            <h4 className="font-medium text-sm text-foreground">
              Billing Address
            </h4>

            <div>
              <Label htmlFor="address">Street Address</Label>
              <Input
                id="address"
                placeholder="123 Main Street"
                value={cardDetails.address}
                onChange={(e) => handleInputChange("address", e.target.value)}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Label htmlFor="city">City</Label>
                </div>
                <Input
                  id="city"
                  placeholder="Dubai"
                  value={cardDetails.city}
                  onChange={(e) => handleInputChange("city", e.target.value)}
                  className={salikData?.city ? "bg-orange-50/50" : ""}
                />
              </div>
              <div>
                <Label htmlFor="postalCode">Postal Code</Label>
                <Input
                  id="postalCode"
                  placeholder="12345"
                  value={cardDetails.postalCode}
                  onChange={(e) =>
                    handleInputChange("postalCode", e.target.value)
                  }
                />
              </div>
            </div>

            <div>
              <Label htmlFor="country">Country</Label>
              <Select
                value={cardDetails.country}
                onValueChange={(value) => handleInputChange("country", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="UAE">United Arab Emirates</SelectItem>
                  <SelectItem value="USA">United States</SelectItem>
                  <SelectItem value="UK">United Kingdom</SelectItem>
                  <SelectItem value="CA">Canada</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Security Notice */}
        <div className="flex items-center mt-6 p-3 bg-muted/30 rounded-lg">
          <Lock className="w-4 h-4 text-primary mr-2" />
          <span className="text-sm text-muted-foreground">
            Your payment information is secure and encrypted
          </span>
        </div>

        {/* Payment Button */}
        <Button
          className="w-full mt-6 bg-primary hover:bg-primary/90 text-primary-foreground"
          onClick={handlePayment}
          size="lg"
        >
          <CreditCard className="w-4 h-4 mr-2" />
          Pay AED {totalPrice.toFixed(2)}
        </Button>
      </Card>
    </div>
  );
}
