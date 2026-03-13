import { Header } from "./Header";
import { Footer } from "./Footer";
import { FloatingCalendlyCTA } from "@/components/sections/CalendlyCTA";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <FloatingCalendlyCTA />
    </div>
  );
}
