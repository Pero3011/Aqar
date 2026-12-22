import { useState } from "react";
import PropSearch from "../components/PropSearch";
import Filter from "../components/Filter";
import MatchingResults from "../components/MatchingResults";
import {
  FadeInItem,
  StaggerContainer,
} from "../../../components/shared/PageMotion";

const DEFAULT_FILTERS = {
  keyword: "",
  city: "All Cities",
  neighborhood: "All Neighborhoods",
  minPrice: 0,
  maxPrice: 100000,
  bedrooms: [],
};

function PropsPage() {
  const [appliedFilters, setAppliedFilters] = useState(DEFAULT_FILTERS);

  const handleApplyFilters = (nextFilters) => {
    setAppliedFilters(nextFilters);
  };

  const handleResetFilters = () => {
    setAppliedFilters(DEFAULT_FILTERS);
  };

  // Hero search updates the same frontend filter state.
  const handleHeroSearch = ({ keyword, city }) => {
    setAppliedFilters((prev) => ({
      ...prev,
      keyword: keyword ?? prev.keyword,
      city: city || prev.city,
    }));
  };

  return (
    <StaggerContainer stagger={0.1}>
      <div className="flex flex-col">
        <PropSearch onSearch={handleHeroSearch} />
        <FadeInItem>
          <Filter
            initialFilters={appliedFilters}
            onApply={handleApplyFilters}
            onReset={handleResetFilters}
          />
        </FadeInItem>
        <FadeInItem>
          <MatchingResults filters={appliedFilters} onClearFilters={handleResetFilters} />
        </FadeInItem>
      </div>
    </StaggerContainer>
  );
}

export default PropsPage;
