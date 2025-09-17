import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <div className="w-full max-w-5xl mx-auto flex flex-col flex-1 my-2">
        <Navigation />
        <div className="flex-1 px-2 lg:px-0">{children}</div>
        <Footer />
      </div>
    </div>
  );
}
