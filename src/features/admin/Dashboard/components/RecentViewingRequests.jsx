import { ArrowRight, CalendarCheck, CheckCircle2 } from "lucide-react";
import { useFetch } from "../../../../hooks/useFetch";
import { dashboardService } from "../../../../services/dashboardService";
import { ErrorState, LoadingState } from "../../../../components/shared/DataState";

const statusStyles = {
  Confirmed: "bg-emerald-50 text-emerald-700",
  Pending: "bg-amber-50 text-amber-700",
  Cancelled: "bg-rose-50 text-rose-700",
};

function RecentViewingRequests() {
  const {
    data: viewingRequests,
    loading,
    error,
    retry,
  } = useFetch(() => dashboardService.getRecentViewingRequests(), []);

  if (loading) return <LoadingState message="Loading recent requests..." />;
  if (error) return <ErrorState message={error} onRetry={retry} />;

  return (
    <div className="bg-white rounded-xl shadow-medium p-5 flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-primary">
          <CalendarCheck size={18} className="shrink-0" />
          <h2 className="text-lg font-bold">Recent Viewing Requests</h2>
        </div>

        <span className="bg-amber-50 text-[#7D5700] text-[11px] font-bold px-3 py-1 rounded-full">
          14 Action Required
        </span>
      </div>

      <div className="overflow-x-auto -mx-5 px-5">
        <table className="w-full min-w-[600px] text-left border-collapse">
          <thead>
            <tr className="bg-neutral text-[11px] font-bold uppercase tracking-wider text-subText">
              <th className="py-2.5 px-3 rounded-l-lg">Client</th>
              <th className="py-2.5 px-3">Target Property</th>
              <th className="py-2.5 px-3">Slot Time</th>
              <th className="py-2.5 px-3 rounded-r-lg">Status</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {(viewingRequests || []).map((item) => (
              <tr
                key={`${item.clientName}-${item.date}`}
                className="hover:bg-neutral/50 transition-colors"
              >
                <td className="py-3.5 px-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${item.avatarClass}`}
                    >
                      {item.initials}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-primary truncate">
                        {item.clientName}
                      </p>
                      <p className="text-xs text-subText truncate">
                        {item.clientEmail}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="py-3.5 px-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.propertyImage}
                      alt={item.propertyTitle}
                      className="w-12 h-9 rounded-md object-cover shrink-0 bg-gray-100"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-primary truncate">
                        {item.propertyTitle}
                      </p>
                      <p className="text-xs text-subText truncate">
                        {item.propertyLocation}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="py-3.5 px-3 whitespace-nowrap">
                  <p className="text-xs font-bold text-primary">{item.date}</p>
                  <p className="text-xs text-subText">{item.time}</p>
                </td>

                <td className="py-3.5 px-3 whitespace-nowrap">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${statusStyles[item.status]}`}
                  >
                    {item.status === "Confirmed" ? (
                      <CheckCircle2 size={13} className="shrink-0" />
                    ) : (
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          item.status === "Pending"
                            ? "bg-amber-500"
                            : "bg-rose-500"
                        }`}
                      />
                    )}
                    <span>{item.status}</span>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-gray-100 text-xs">
        <span className="text-subText">
          Showing 5 of 14 viewing sessions pending or scheduled
        </span>
        <button
          type="button"
          className="inline-flex items-center gap-1 font-bold text-[#7D5700] hover:underline"
        >
          <span>View All 14 Requests</span>
          <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
}

export default RecentViewingRequests;
