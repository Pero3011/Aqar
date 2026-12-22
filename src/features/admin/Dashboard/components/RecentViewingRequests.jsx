import { ArrowRight, CalendarCheck, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

const statusStyles = {
  Confirmed: "bg-emerald-50 text-emerald-700",
  Pending: "bg-amber-50 text-amber-700",
  Cancelled: "bg-rose-50 text-rose-700",
};

function RecentViewingRequests({ data = {} }) {
  const items = data.items || [];
  const actionRequiredCount = data.actionRequiredCount ?? 0;
  const totalCount = data.totalCount ?? 0;
  const shownCount = data.shownCount ?? items.length;

  return (
    <div className="bg-white rounded-xl shadow-medium p-5 flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-primary">
          <CalendarCheck size={18} className="shrink-0" />
          <h2 className="text-lg font-bold">Recent Viewing Requests</h2>
        </div>

        <span className="bg-amber-50 text-[#7D5700] text-[11px] font-bold px-3 py-1 rounded-full">
          {actionRequiredCount} Action Required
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
            {items.length === 0 ? (
              <tr>
                <td colSpan={4} className="py-8 text-center text-sm text-subText">
                  No viewing requests yet.
                </td>
              </tr>
            ) : (
              items.map((item) => (
                <tr
                  key={item.id || `${item.clientName}-${item.date}`}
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
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${statusStyles[item.status] || statusStyles.Pending}`}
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
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-gray-100 text-xs">
        <span className="text-subText">
          Showing {shownCount} of {totalCount} viewing sessions pending or scheduled
        </span>
        <Link
          to="/admin/requests"
          className="inline-flex items-center gap-1 font-bold text-[#7D5700] hover:underline"
        >
          <span>View All {totalCount} Requests</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}

export default RecentViewingRequests;
