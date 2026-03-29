import AdsShowcaseMain from "@/AdsShowcase/AdsShowcase_main";
import HomeDiscoveryMain from "@/HomeDiscovery/HomeDiscovery_main";
import LandingMain from "@/Landing/Landing_main";
import SharedUIMain from "@/SharedUI/SharedUI_main";

export default function HomePage() {
  return (
    <>
      <LandingMain />
      <HomeDiscoveryMain provinceId="cebu" />
      <SharedUIMain eyebrow="Local Partners" title="Trusted regional partners woven into the planner." description="Sponsored placements stay editorial, rounded, and route-aware rather than breaking the flow.">
        <AdsShowcaseMain />
      </SharedUIMain>
    </>
  );
}
