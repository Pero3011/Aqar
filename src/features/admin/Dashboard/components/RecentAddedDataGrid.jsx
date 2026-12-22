import RecentViewingRequests from "./RecentViewingRequests";
import NewlyListed from "./NewlyListed";

function RecentAddedDataGrid({ data = {} }) {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
      <div className="xl:col-span-8">
        <RecentViewingRequests data={data.recentViewingRequests} />
      </div>
      <div className="xl:col-span-4">
        <NewlyListed data={data.newlyListed} />
      </div>
    </div>
  );
}

export default RecentAddedDataGrid;
