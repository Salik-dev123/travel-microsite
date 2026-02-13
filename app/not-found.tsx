import Link from "next/link";
import { Header } from "@/components/travel-insurance/header";
import { Footer } from "@/components/travel-insurance/footer";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-secondary">
      <Header showBack={false} />
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4 text-foreground">404</h1>
          <p className="text-xl text-muted-foreground mb-4">
            Oops! Page not found
          </p>
          <Link
            href="/"
            className="text-liva-blue hover:text-liva-blue/80 underline"
          >
            Return to Home
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}
