import { ArrowRight, Building2 } from "lucide-react";
import { useFetch } from "../../../../hooks/useFetch";
import { dashboardService } from "../../../../services/dashboardService";
import { ErrorState, LoadingState } from "../../../../components/shared/DataState";

function NewlyListed() {
  const {
    data: newlyListedProperties,
    loading,
    error,
    retry,
  } = useFetch(() => dashboardService.getNewlyListed(), []);

  if (loading) return <LoadingState message="Loading newly listed..." />;
  if (error) return <ErrorState message={error} onRetry={retry} />;

  return (
    <div className="bg-white rounded-xl shadow-medium p-5 flex flex-col justify-between gap-5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-primary">
          <Building2 size={18} className="shrink-0" />
          <h2 className="text-lg font-bold">Newly Listed</h2>
        </div>
        <span className="text-xs font-medium text-subText">Cairo Metro</span>
      </div>

      <div className="flex flex-col gap-4">
        {(newlyListedProperties || []).map((property) => (
          <div
            key={property.title}
            className="flex items-center gap-3 p-1.5 -mx-1.5 rounded-xl hover:bg-neutral/60 transition-colors"
          >
            <img
              src={property.image}
              alt={property.title}
              className="w-14 h-14 rounded-lg object-cover shrink-0 bg-gray-100"
            />

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-primary truncate">
                  {property.title}
                </h3>
                <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-md shrink-0">
                  Available
                </span>
              </div>

              <p className="text-xs text-subText truncate mt-0.5">
                {property.details}
              </p>

              <div className="flex items-center justify-between gap-2 mt-1">
                <p className="text-xs font-bold text-[#7D5700]">
                  {property.price}
                  <span className="text-[11px] font-normal text-subText">
                    /mo
                  </span>
                </p>
                <span className="text-[11px] text-subText shrink-0">
                  {property.timeAgo}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        className="w-full py-2.5 px-4 rounded-xl bg-neutral hover:bg-gray-200/70 text-xs font-bold text-primary flex items-center justify-center gap-1.5 transition-colors"
      >
        <span>Manage Full Inventory (142)</span>
        <ArrowRight size={14} />
      </button>
    </div>
  );
}

export default NewlyListed;
