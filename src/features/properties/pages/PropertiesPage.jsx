import PropSearch from "../components/PropSearch";
import Filter from "../components/Filter";
import MatchingResults from "../components/MatchingResults";

function PropertiesPage() {
  return (
    <div className="flex flex-col">
      <PropSearch />
      <Filter />
      <MatchingResults />
    </div>
  );
}

export default PropertiesPage;
