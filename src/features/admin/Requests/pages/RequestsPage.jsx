import { useState } from "react";
import { Download } from "lucide-react";
import RequestsKPICardGrid from "../components/RequestsKPICardGrid";
import RequestsFilterBar, {
  defaultRequestFilters,
} from "../components/RequestsFilterBar";
import RequestsTable from "../components/RequestsTable";
import {
  FadeInItem,
  StaggerContainer,
} from "../../../../components/shared/PageMotion";
import { useFetch } from "../../../../hooks/useFetch";
import { requestService } from "../../../../services/requestService";
import { ErrorState, LoadingState } from "../../../../components/shared/DataState";
import Modal from "../../../../components/shared/Modal";

function RequestsPage() {
  const {
    data,
    setData,
    loading,
    error,
    retry,
  } = useFetch(() => requestService.getAdminRequests(), []);
  const requests = data || [];

  const [filters, setFilters] = useState(defaultRequestFilters);
  const [pendingAction, setPendingAction] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const [actionError, setActionError] = useState("");

  const handleRequestAction = (request, status) => {
    setActionError("");
    setPendingAction({ request, status });
  };

  const confirmAction = async () => {
    if (!pendingAction) return;
    const { request, status } = pendingAction;
    try {
      setBusyId(request.id);
      setActionError("");
      await requestService.updateRequestStatus(request.id, status);
      const newLabel = status === "Confirmed" ? "Confirmed" : "Cancelled";
      setData((prev) =>
        (prev || []).map((item) =>
          item.id === request.id ? { ...item, status: newLabel, rawStatus: status } : item,
        ),
      );
      setPendingAction(null);
    } catch (err) {
      setActionError(err?.message || "Could not update the viewing request.");
      setPendingAction(null);
    } finally {
      setBusyId(null);
    }
  };

  const handleDownloadReport = () => {
    const blob = new Blob([JSON.stringify(requests, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "aqar-viewing-requests.json";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <StaggerContainer>
      <div className="px-4 sm:px-8 py-6 flex flex-col gap-6">
        {/* Header */}
        <FadeInItem>
          <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* LHS */}
            <div>
              <span className="font-bold text-[10px] tracking-wider uppercase text-[#7D5700]">
                {"ADMIN PORTAL > GOVERNANCE > VIEWING REQUESTS"}
              </span>
              <h1 className="text-3xl sm:text-4xl font-semibold text-primary mt-1">
                Viewing Requests &amp; Tour Dispatch
              </h1>
              <p className="text-sm text-subText mt-1 max-w-2xl">
                Review, confirm, and cancel client walkthrough appointments
                across Cairo, Giza, and Alexandria properties.
              </p>
            </div>

            {/* RHS */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handleDownloadReport}
                disabled={!requests.length}
                className="inline-flex items-center gap-2 bg-white border border-gray-200 hover:bg-neutral text-xs font-semibold text-primary px-4 py-2.5 rounded-xl shadow-2xs transition-colors disabled:opacity-60"
              >
                <Download size={15} />
                <span>Export Schedule</span>
              </button>
            </div>
          </header>
        </FadeInItem>

        {loading && <LoadingState message="Loading viewing requests..." />}
        {error && <ErrorState message={error} onRetry={retry} />}

        {!loading && !error && (
          <>
            {actionError && (
              <p
                role="alert"
                className="px-4 py-3 text-sm font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-xl"
              >
                {actionError}
              </p>
            )}

            {/* KPI Cards */}
            <FadeInItem>
              <RequestsKPICardGrid requests={requests} />
            </FadeInItem>

            {/* Filter Bar */}
            <FadeInItem>
              <RequestsFilterBar
                requests={requests}
                filters={filters}
                onChange={setFilters}
              />
            </FadeInItem>

            {/* Requests Table */}
            <FadeInItem>
              <RequestsTable
                requests={requests}
                filters={filters}
                busyId={busyId}
                onRequestAction={handleRequestAction}
              />
            </FadeInItem>
          </>
        )}

        <Modal
          open={Boolean(pendingAction)}
          title={
            pendingAction?.status === "Confirmed"
              ? "Confirm Viewing Request"
              : pendingAction?.request?.status === "Confirmed"
                ? "Cancel Confirmed Viewing"
                : "Reject Viewing Request"
          }
          onClose={() => setPendingAction(null)}
        >
          {pendingAction && (
            <div className="flex flex-col gap-4">
              <p className="text-sm text-subText">
                {pendingAction.status === "Confirmed"
                  ? "Confirm this viewing slot? The client will see it as scheduled."
                  : "Cancel this viewing? The time slot will be released for other clients."}
              </p>
              <div className="rounded-xl bg-neutral p-3 text-xs text-primary flex flex-col gap-1">
                <span className="font-bold">{pendingAction.request.clientName}</span>
                <span>{pendingAction.request.propertyTitle}</span>
                <span>
                  {pendingAction.request.date} · {pendingAction.request.time}
                </span>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setPendingAction(null)}
                  className="px-4 py-2 rounded-lg bg-white border border-gray-200 text-xs font-bold text-primary hover:bg-neutral"
                >
                  Go Back
                </button>
                <button
                  type="button"
                  onClick={confirmAction}
                  className={`px-4 py-2 rounded-lg text-xs font-bold text-white ${
                    pendingAction.status === "Confirmed"
                      ? "bg-emerald-600 hover:bg-emerald-700"
                      : "bg-rose-600 hover:bg-rose-700"
                  }`}
                >
                  {pendingAction.status === "Confirmed" ? "Confirm" : "Cancel Request"}
                </button>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </StaggerContainer>
  );
}

export default RequestsPage;
