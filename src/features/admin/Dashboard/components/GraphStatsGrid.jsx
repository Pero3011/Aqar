import OccupancyMix from "./OccupancyMix";
import ViewingFunnel from "./ViewingFunnel";
import RevenueTrend from "./RevenueTrend";
import TerritorySpread from "./TerritorySpread";

function GraphStatsGrid({ graphStats = {} }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
      <OccupancyMix items={graphStats.occupancyMix} />
      <ViewingFunnel stats={graphStats.viewingFunnel} />
      <RevenueTrend revenueData={graphStats.revenueTrend} />
      <TerritorySpread
        territories={graphStats.territorySpread?.items}
        highestDemandNote={graphStats.territorySpread?.highestDemandNote}
      />
    </div>
  );
}

export default GraphStatsGrid;
