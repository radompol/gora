import MapViewMain from "@/MapView/MapView_main";
import { getLoopStops, listPublishedLoops } from "@/lib/data/repositories";

export default async function MapPage() {
  const loops = await listPublishedLoops();
  const featuredLoop = loops[0];
  const stops = featuredLoop ? await getLoopStops(featuredLoop.id) : [];

  return <MapViewMain stops={stops} />;
}
