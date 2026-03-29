import HomeDiscoveryMain from "@/HomeDiscovery/HomeDiscovery_main";
import LocationPermissionMain from "@/LocationPermission/LocationPermission_main";
import ProvinceSelectorMain from "@/ProvinceSelector/ProvinceSelector_main";
import SearchMain from "@/Search/Search_main";
import SharedUIMain from "@/SharedUI/SharedUI_main";

export default function ExplorePage() {
  return (
    <>
      <LocationPermissionMain />
      <SharedUIMain eyebrow="Explore" title="Browse first, then refine by province and mode.">
        <div className="grid">
          <ProvinceSelectorMain />
        </div>
      </SharedUIMain>
      <SharedUIMain eyebrow="Search" title="Fast search for routes, food, and places.">
        <SearchMain />
      </SharedUIMain>
      <HomeDiscoveryMain provinceId="cebu" selectedMode="BALANCED" />
    </>
  );
}
