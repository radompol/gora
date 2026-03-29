import { listPublishedLoops, listProvinces } from "@/lib/data/repositories";
import LoopExplorerClient from "@/LoopExplorer/LoopExplorerClient";

export async function LoopExplorerMain() {
  const [loops, provinces] = await Promise.all([listPublishedLoops(), listProvinces()]);

  return <LoopExplorerClient loops={loops} provinces={provinces} />;
}

export default LoopExplorerMain;
