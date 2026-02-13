"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";

interface HeaderProps {
  onBack?: () => void;
  showBack?: boolean;
}

export function Header({ onBack, showBack = true }: HeaderProps) {
  const router = useRouter();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      router.back();
    }
  };

  return (
    <header className="bg-orange-100 text-foreground px-4 py-4 shadow-lg">
      <div className="flex items-center justify-between max-w-md mx-auto">
        {showBack ? (
          <button
            onClick={handleBack}
            className="p-2 hover:bg-orange-200 rounded-lg transition-colors"
            aria-label="Go back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        ) : (
          <div className="w-9" />
        )}
        <div className="flex-1 flex justify-center">
          <Image
            src="/liva-logo.png"
            alt="LIVA"
            width={120}
            height={48}
            className="h-12 w-auto"
            priority
          />
        </div>
        <div className="w-9" />
      </div>
    </header>
  );
}
