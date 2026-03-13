import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const CALENDLY_URL = "https://calendly.com/sandeepmarwaha-emendo/30min";

export function CalendlyButton({ variant = "cta", size = "lg", className = "" }: {
  variant?: "cta" | "hero" | "outline";
  size?: "lg" | "xl" | "default";
  className?: string;
}) {
  return (
    <Button variant={variant} size={size} className={className} asChild>
      <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
        Book a Free 30-Minute Consultation
        <ArrowRight className="w-5 h-5" />
      </a>
    </Button>
  );
}

export function FloatingCalendlyCTA() {
  return (
    <div className="fixed bottom-6 right-6 z-50 hidden md:block">
      <a
        href={CALENDLY_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full shadow-elevated hover:shadow-lg hover:scale-105 transition-all duration-300 text-sm font-semibold"
      >
        📅 Book Free Consultation
      </a>
    </div>
  );
}

export { CALENDLY_URL };
