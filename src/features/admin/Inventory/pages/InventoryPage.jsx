import { useState } from "react";
import { Download, Plus } from "lucide-react";
import AddPropertyModal from "../../../../components/shared/AddPropertyModal";
import InventoryKPICardGrid from "../components/InventoryKPICardGrid";
import InventoryFilterBar, {
  defaultInventoryFilters,
} from "../components/InventoryFilterBar";
import InventoryTable from "../components/InventoryTable";
import {
  FadeInItem,
  StaggerContainer,
} from "../../../../components/shared/PageMotion";
import { useFetch } from "../../../../hooks/useFetch";
import { propertyService } from "../../../../services/propertyService";
import { ErrorState, LoadingState } from "../../../../components/shared/DataState";

function InventoryPage() {
  const [filters, setFilters] = useState(defaultInventoryFilters);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const {
    data,
    loading,
    error,
    retry,
    setData,
  } = useFetch(() => propertyService.getInventoryProperties(), []);
  const properties = data || [];

  const handleReset = () => setFilters(defaultInventoryFilters);

  const handleStatusChange = async (id, status) => {
    await propertyService.updateInventoryPropertyStatus(id, status);
    setData((prev) =>
      (prev || []).map((property) =>
        property.id === id ? { ...property, status } : property,
      ),
    );
  };

  const handleDownloadReport = () => {
    const blob = new Blob([JSON.stringify(properties, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "aqar-inventory-report.json";
    link.click();
    URL.revokeObjectURL(url);
  };

  const totalUnits = properties.length;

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
                {totalUnits} TOTAL UNITS
              </span>
            </section>

            {/* RHS */}
            <section className="flex flex-wrap items-center justify-start md:justify-end gap-3">
              <button
                type="button"
                onClick={handleDownloadReport}
                disabled={!properties.length}
                className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-xl shadow-medium text-xs font-bold text-primary hover:bg-bgLight disabled:opacity-60"
              >
                <Download size={16} />
                <span>Export Inventory</span>
              </button>

              <button
                type="button"
                onClick={() => setAddModalOpen(true)}
                className="flex items-center gap-2 bg-[#7D5700] text-white px-4 py-2.5 rounded-xl text-xs font-bold hover:bg-[#996B00]"
              >
                <Plus size={16} />
                <span>Add New Property</span>
              </button>
            </section>
          </header>
        </FadeInItem>

        {loading && <LoadingState message="Loading inventory..." />}
        {error && <ErrorState message={error} onRetry={retry} />}

        {!loading && !error && (
          <>
            {/* KPI Cards */}
            <FadeInItem>
              <InventoryKPICardGrid properties={properties} />
            </FadeInItem>

            {/* Filter Bar */}
            <FadeInItem>
              <InventoryFilterBar
                properties={properties}
                filters={filters}
                onChange={setFilters}
                onReset={handleReset}
              />
            </FadeInItem>

            {/* Inventory Table */}
            <FadeInItem>
              <InventoryTable
                properties={properties}
                filters={filters}
                onRetry={retry}
                onStatusChange={handleStatusChange}
              />
            </FadeInItem>
          </>
        )}

        <AddPropertyModal
          open={addModalOpen}
          onClose={() => setAddModalOpen(false)}
          onCreated={(created) => {
            if (created) {
              setData((prev) => [created, ...(prev || [])]);
            }
          }}
        />
      </div>
    </StaggerContainer>
  );
}

export default InventoryPage;
