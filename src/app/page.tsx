import { SiteHeader } from "@/components/sections/SiteHeader";
import { Hero } from "@/components/sections/Hero";
import { StatsRow } from "@/components/sections/StatsRow";
import { EngineSection } from "@/components/sections/EngineSection";
import { InterfaceSection } from "@/components/sections/InterfaceSection";
import { DownloadsSection } from "@/components/sections/DownloadsSection";
import { ExtensionSection } from "@/components/sections/ExtensionSection";
import { ArchiveSection } from "@/components/sections/ArchiveSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { DownloadProvider } from "@/providers/DownloadProvider";
import { LenisProvider } from "@/providers/LenisProvider";
import { ReleaseProvider } from "@/providers/ReleaseProvider";
import { fetchLatestRelease } from "@/lib/github-release";

export default async function Home() {
  const release = await fetchLatestRelease();

  return (
    <ReleaseProvider release={release}>
      <LenisProvider>
        <DownloadProvider>
          <SiteHeader />
          <main>
            <Hero />
            <StatsRow />
            <EngineSection />
            <InterfaceSection />
            <DownloadsSection />
            <ExtensionSection />
            <ArchiveSection />
            <FaqSection />
          </main>
          <SiteFooter />
        </DownloadProvider>
      </LenisProvider>
    </ReleaseProvider>
  );
}
