import {
  Calendar,
  CalendarCheck,
  CheckCircle2,
  MessageSquare,
} from "lucide-react";
import { useEffect, useState } from "react";
import Pagination from "../../../../components/shared/Pagination";
import { defaultRequestFilters } from "./RequestsFilterBar";

const statusBadgeStyles = {
  "Pending Review": "bg-amber-50 text-[#7D5700]",
  Confirmed: "bg-emerald-50 text-emerald-700",
  Cancelled: "bg-rose-50 text-rose-700",
};

function RequestsTable({
  requests = [],
  filters = defaultRequestFilters,
  busyId,
  onRequestAction,
}) {
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(5);

  // Frontend filtering + sorting (no server-side filter params used).
  const visibleRequests = (() => {
    const query = String(filters.search || "").trim().toLowerCase();
    const tab = filters.tab || "All Requests";
    const city = filters.city || "all";

    let list = (requests || []).filter((req) => {
      if (tab !== "All Requests" && req.status !== tab) return false;
      if (city !== "all" && String(req.city || "").toLowerCase() !== city.toLowerCase()) return false;
      if (query) {
        const hay = [req.clientName, req.email, req.propertyTitle, req.reference, req.location]
          .map((v) => String(v || "").toLowerCase())
          .join(" ");
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    list = [...list].sort((a, b) => {
      const keyA = String(a.dateSortKey || "");
      const keyB = String(b.dateSortKey || "");
      const cmp = keyA.localeCompare(keyB);
      return filters.sort === "latest" ? -cmp : cmp;
    });

    return list;
  })();

  const totalPages = Math.max(1, Math.ceil(visibleRequests.length / perPage));
  const safePage = Math.min(currentPage, totalPages);
  const pageItems = visibleRequests.slice((safePage - 1) * perPage, safePage * perPage);

  useEffect(() => {
    if (currentPage !== safePage) setCurrentPage(safePage);
  }, [currentPage, safePage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-medium overflow-hidden">
      {/* Responsive Table Wrapper */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[940px] text-left border-collapse">
          <thead>
            <tr className="bg-neutral/70 border-b border-gray-100 text-[11px] font-bold uppercase tracking-wider text-subText">
              <th className="py-3.5 px-5">Client Profile</th>
              <th className="py-3.5 px-4">Target Property</th>
              <th className="py-3.5 px-4">Requested Slot &amp; Notes</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-5">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {pageItems.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-10 text-center text-sm text-subText">
                  No viewing requests match your filters.
                </td>
              </tr>
            ) : (
              pageItems.map((req) => {
                const isCancelled = req.status === "Cancelled";
                const isConfirmed = req.status === "Confirmed";
                const isPending = req.status === "Pending Review";

                return (
                  <tr
                    key={req.id}
                    className={`align-top transition-colors hover:bg-neutral/40 ${
                      isCancelled ? "opacity-75" : ""
                    }`}
                  >
                    {/* Client Profile */}
                    <td className="py-5 px-5">
                      <div className="flex items-start gap-3">
                        <span
                          className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${req.avatarClass}`}
                        >
                          {req.initials}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-primary">
                            {req.clientName}
                          </p>
                          <p className="text-xs text-subText mt-0.5">
                            {req.email}
                          </p>
                          {req.phone && (
                            <p className="text-[11px] text-subText mt-0.5">
                              {req.phone}
                            </p>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* Target Property */}
                    <td className="py-5 px-4">
                      <div className="flex items-start gap-3">
                        <img
                          src={req.image}
                          alt={req.propertyTitle}
                          className="w-16 h-12 rounded-lg object-cover shrink-0 bg-gray-100"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-primary">
                            {req.propertyTitle}
                          </p>
                          <p className="text-xs text-subText mt-0.5">
                            Ref #{req.reference} — {req.location}
                          </p>
                          <p
                            className={`text-xs font-bold mt-0.5 ${
                              isCancelled ? "text-subText" : "text-[#7D5700]"
                            }`}
                          >
                            {req.price}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Requested Slot & Notes */}
                    <td className="py-5 px-4 max-w-64">
                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-primary">
                          {isConfirmed ? (
                            <CalendarCheck
                              size={14}
                              className="text-emerald-700 shrink-0"
                            />
                          ) : (
                            <Calendar
                              size={14}
                              className={
                                isCancelled
                                  ? "text-subText shrink-0"
                                  : "text-[#7D5700] shrink-0"
                              }
                            />
                          )}
                          <span>{req.date}</span>
                        </div>

                        {req.time && (
                          <span className="inline-block w-fit bg-neutral px-2 py-0.5 rounded-md text-[11px] font-medium text-primary">
                            {req.time}
                          </span>
                        )}

                        {req.note && (
                          <div className="bg-neutral/80 rounded-lg p-2.5 flex items-start gap-2 text-xs italic text-subText mt-0.5">
                            <MessageSquare
                              size={13}
                              className="shrink-0 mt-0.5 text-subText"
                            />
                            <span>{req.note}</span>
                          </div>
                        )}
                      </div>
                    </td>

                    {/* Status */}
                    <td className="py-5 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${statusBadgeStyles[req.status]}`}
                      >
                        {isConfirmed ? (
                          <CheckCircle2 size={13} className="shrink-0" />
                        ) : (
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              isCancelled ? "bg-rose-500" : "bg-[#7D5700]"
                            }`}
                          />
                        )}
                        <span>{req.status}</span>
                      </span>
                    </td>

                    {/* Action */}
                    <td className="py-5 px-5 whitespace-nowrap">
                      {isPending && (
                        <div className="flex flex-col gap-1.5">
                          <button
                            type="button"
                            disabled={Boolean(busyId)}
                            onClick={() => onRequestAction?.(req, "Confirmed")}
                            className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold disabled:opacity-50"
                          >
                            Confirm
                          </button>
                          <button
                            type="button"
                            disabled={Boolean(busyId)}
                            onClick={() => onRequestAction?.(req, "Cancelled")}
                            className="px-3 py-1.5 rounded-lg bg-white border border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-bold disabled:opacity-50"
                          >
                            Reject
                          </button>
                        </div>
                      )}
                      {isConfirmed && (
                        <button
                          type="button"
                          disabled={Boolean(busyId)}
                          onClick={() => onRequestAction?.(req, "Cancelled")}
                          className="px-3 py-1.5 rounded-lg bg-white border border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-bold disabled:opacity-50"
                        >
                          Cancel Viewing
                        </button>
                      )}
                      {isCancelled && (
                        <span className="text-xs italic text-subText">No action</span>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Reusable Pagination */}
      <Pagination
        currentPage={safePage}
        totalItems={visibleRequests.length}
        perPage={perPage}
        perPageOptions={[5, 10, 20, 50]}
        itemLabel="viewing requests"
        onPageChange={setCurrentPage}
        onPerPageChange={(value) => {
          setPerPage(value);
          setCurrentPage(1);
        }}
      />
    </div>
  );
}

export default RequestsTable;
