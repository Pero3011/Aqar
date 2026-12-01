import { Download, Plus } from "lucide-react";
import InventoryKPICardGrid from "../components/InventoryKPICardGrid";
import InventoryFilterBar from "../components/InventoryFilterBar";
import InventoryTable from "../components/InventoryTable";
import {
  FadeInItem,
  StaggerContainer,
} from "../../../../components/shared/PageMotion";

function InventoryPage() {
  return (
    <StaggerContainer>
      <div className="px-4 sm:px-8 py-6 flex flex-col gap-6">
        <FadeInItem>
          <header className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center justify-between">
            {/* LHS */}
            <section className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-bold text-[10px] text-subText">{`PORTFOLIO GOVERNANCE > UNIT INVENTORY`}</span>
                <h1 className="text-3xl sm:text-4xl font-semibold">
                  Property Inventory
                </h1>
              </div>
              <span className="bg-primary text-[10px] font-bold text-white rounded-full px-2.5 py-1">
                142 TOTAL UNITS
              </span>
            </section>

            {/* RHS */}
            <section className="flex flex-wrap items-center md:justify-end gap-3 font-semibold">
              <button className="flex items-center gap-2 bg-bgLight text-[14px] text-subText px-4 py-2 rounded-lg">
                <Download size={16} />
                Export CSV / Excel
              </button>
              <button className="flex items-center gap-2 bg-[#7D5700] text-[14px] text-white px-4 py-2 rounded-lg">
                <Plus size={16} />
                Add New Property
              </button>
            </section>
          </header>
        </FadeInItem>

        {/* Inventory KPI Cards */}
        <FadeInItem>
          <InventoryKPICardGrid />
        </FadeInItem>

        {/* Inventory Filter Bar */}
        <FadeInItem>
          <InventoryFilterBar />
        </FadeInItem>

        {/* Inventory Table */}
        <FadeInItem>
          <InventoryTable />
        </FadeInItem>
      </div>
    </StaggerContainer>
  );
}

export default InventoryPage;
