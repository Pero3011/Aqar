import PropSearch from "../components/PropSearch";
import Filter from "../components/Filter";
import MatchingResults from "../components/MatchingResults";
import {
  FadeInItem,
  StaggerContainer,
} from "../../../components/shared/PageMotion";

function PropsPage() {
  return (
    <StaggerContainer stagger={0.1}>
      <div className="flex flex-col">
        <PropSearch />
        <FadeInItem>
          <Filter />
        </FadeInItem>
        <FadeInItem>
          <MatchingResults />
        </FadeInItem>
      </div>
    </StaggerContainer>
  );
}

export default PropsPage;
