import { HomeHeroCta } from "@/components/marketing/HomeHeroCta";
import { HomeShopWhySection } from "@/components/marketing/HomeShopWhySection";

export default function Home() {
  return (
    <div className="flex min-h-0 flex-1 flex-col bg-[#eaf4ef] font-sans text-zinc-900">
      <HomeHeroCta />
      <HomeShopWhySection />
    </div>
  );
}
