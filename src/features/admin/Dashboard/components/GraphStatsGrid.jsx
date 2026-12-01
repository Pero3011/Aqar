import OccupancyMix from "./OccupancyMix";
import ViewingFunnel from "./ViewingFunnel";
import RevenueTrend from "./RevenueTrend";
import TerritorySpread from "./TerritorySpread";

function GraphStatsGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
      <OccupancyMix />
      <ViewingFunnel />
      <RevenueTrend />
      <TerritorySpread />
    </div>
  );
}

export default GraphStatsGrid;
