import { Circle, Earth, MapPin } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FadeInItem,
  StaggerContainer,
} from "../../../../components/shared/PageMotion";
import Pagination from "../../../../components/shared/Pagination";
import AppointmentsKPICardGrid from "../components/AppointmentsKPICardGrid";
import AppointmentsFilterBar from "../components/AppointmentsFilterBar";
import AppointmentsCardsGrid from "../components/AppointmentsCardsGrid";
import Modal from "../../../../components/shared/Modal";
import { appointmentService } from "../../../../services/appointmentService";

const PER_PAGE = 6;
const DEFAULT_FILTERS = { status: "all", search: "", date: "", sort: "upcoming" };

function toDateValue(v) {
  if (!v) return 0;
  const d = new Date(v + "T00:00:00");
  return Number.isNaN(d.getTime()) ? 0 : d.getTime();
}

function AppointmentsPage() {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, confirmed: 0, cancelled: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [currentPage, setCurrentPage] = useState(1);

  const [cancelTarget, setCancelTarget] = useState(null);
  const [notesTarget, setNotesTarget] = useState(null);
  const [notesValue, setNotesValue] = useState("");
  const [actionBusy, setActionBusy] = useState(false);
  const [actionError, setActionError] = useState("");

  const load = async () => {
    try {
      setLoading(true);
      setError(null);
      const [listRes, statsRes] = await Promise.all([
        appointmentService.getMine(),
        appointmentService.getMyStats(),
      ]);
      setAppointments(listRes.items || []);
      setStats(statsRes || { total: 0, pending: 0, confirmed: 0, cancelled: 0 });
    } catch (err) {
      setError(err?.message || "Failed to load appointments.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  // Frontend filter + sort
  const filtered = useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    let list = (appointments || []).filter((a) => {
      if (filters.status !== "all" && a.statusKey !== filters.status) return false;
      if (filters.date && String(a.preferredDate) !== filters.date) return false;
      if (q) {
        const hay = [a.propertyTitle, a.propertyNeighborhood, a.propertyCity, a.id, a.notes]
          .map((x) => String(x || "").toLowerCase())
          .join(" ");
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    list.sort((a, b) => {
      const da = toDateValue(a.preferredDate);
      const db = toDateValue(b.preferredDate);
      if (filters.sort === "oldest") return db - da || toDateValue(b.createdAt) - toDateValue(a.createdAt);
      return da - db || toDateValue(a.createdAt) - toDateValue(b.createdAt);
    });
    return list;
  }, [appointments, filters]);

  // Frontend pagination
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  const handleFilterChange = (next) => {
    setFilters(next);
    setCurrentPage(1);
  };

  const openCancel = (appointment) => {
    setActionError("");
    setCancelTarget(appointment);
  };

  const openNotes = (appointment) => {
    setActionError("");
    setNotesTarget(appointment);
    setNotesValue(appointment.notes || "");
  };

  const confirmCancel = async () => {
    if (!cancelTarget) return;
    try {
      setActionBusy(true);
      setActionError("");
      await appointmentService.cancelAppointment(cancelTarget.id);
      setCancelTarget(null);
      await load();
    } catch (err) {
      setActionError(err?.message || "Failed to cancel appointment.");
    } finally {
      setActionBusy(false);
    }
  };

  const saveNotes = async () => {
    if (!notesTarget) return;
    try {
      setActionBusy(true);
      setActionError("");
      await appointmentService.updateNotes(notesTarget.id, notesValue);
      setNotesTarget(null);
      await load();
    } catch (err) {
      setActionError(err?.message || "Failed to update notes.");
    } finally {
      setActionBusy(false);
    }
  };

  return (
    <StaggerContainer stagger={0.1} className="max-w-7xl m-auto flex flex-col gap-6">
      <FadeInItem>
        <span className="text-[12px]">{"Portal > My Account > My Viewing Appointments"}</span>
      </FadeInItem>

      <FadeInItem as="header" className="xl:flex items-end justify-between">
        <div>
          <span className="bg-[#7D5700]/10 text-[#7D5700] text-[10px] flex items-center gap-2 w-fit px-2.5 py-1 rounded-full uppercase font-bold">
            <Circle fill="#7D5700" size={8} />
            Private Walkthrough concierge
          </span>
          <h1 className="text-[32px] font-semibold">My Viewing Appointments</h1>
          <p className="text-subText text-[14px]">
            Track, manage, and review your scheduled private walkthroughs across Cairo, Giza, and Alexandria premier developments.
          </p>
        </div>

        <div className="flex mt-6 items-center gap-2">
          <button type="button" onClick={() => navigate("/")} className="flex items-center gap-1 px-4 py-2.5 rounded-lg bg-primary text-white text-[16px]">
            <MapPin size={14} />
            Book New Viewing
          </button>
          <button type="button" onClick={() => navigate("/")} className="flex items-center gap-1 px-4 py-2.5 rounded-lg bg-[#E7E8EB] text-primary text-[16px]">
            <Earth size={14} />
            Browse Catalog
          </button>
        </div>
      </FadeInItem>

      <FadeInItem>
        <AppointmentsKPICardGrid stats={stats} />
      </FadeInItem>

      <FadeInItem>
        <AppointmentsFilterBar appointments={appointments} filters={filters} onChange={handleFilterChange} />
      </FadeInItem>

      <FadeInItem>
        <AppointmentsCardsGrid
          appointments={pageItems}
          loading={loading}
          error={error}
          onRetry={load}
          onCancel={openCancel}
          onEditNotes={openNotes}
        />
      </FadeInItem>

      <FadeInItem className="rounded-2xl overflow-hidden border border-gray-100 shadow-xs">
        <Pagination
          currentPage={safePage}
          totalItems={filtered.length}
          perPage={PER_PAGE}
          itemLabel="viewing appointments"
          onPageChange={setCurrentPage}
        />
      </FadeInItem>

      <Modal open={Boolean(cancelTarget)} title="Cancel this viewing?" onClose={() => !actionBusy && setCancelTarget(null)} maxWidth="max-w-md">
        <p className="text-sm text-subText">
          {cancelTarget ? "Cancel the viewing for \"" + cancelTarget.propertyTitle + "\" on " + (cancelTarget.preferredDate || "") + "?" : ""}
        </p>
        {actionError && <p className="mt-3 text-sm text-red-600">{actionError}</p>}
        <div className="mt-5 flex items-center justify-end gap-2">
          <button type="button" disabled={actionBusy} onClick={() => setCancelTarget(null)} className="px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium text-subText hover:bg-neutral disabled:opacity-60">Keep appointment</button>
          <button type="button" disabled={actionBusy} onClick={confirmCancel} className="px-4 py-2 rounded-lg bg-red-600 text-white text-sm font-semibold hover:bg-red-700 disabled:opacity-60">
            {actionBusy ? "Cancelling..." : "Cancel Viewing"}
          </button>
        </div>
      </Modal>

      <Modal open={Boolean(notesTarget)} title="Edit request notes" onClose={() => !actionBusy && setNotesTarget(null)} maxWidth="max-w-lg">
        <p className="text-sm text-subText mb-3">Update notes for this viewing request.</p>
        <textarea
          value={notesValue}
          onChange={(e) => setNotesValue(e.target.value)}
          rows={4}
          maxLength={500}
          className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-primary outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
          placeholder="Any specific questions or requests..."
        />
        <div className="mt-1 text-[11px] text-subText text-right">{notesValue.length}/500</div>
        {actionError && <p className="mt-2 text-sm text-red-600">{actionError}</p>}
        <div className="mt-4 flex items-center justify-end gap-2">
          <button type="button" disabled={actionBusy} onClick={() => setNotesTarget(null)} className="px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium text-subText hover:bg-neutral disabled:opacity-60">Close</button>
          <button type="button" disabled={actionBusy} onClick={saveNotes} className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-tertiary disabled:opacity-60">
            {actionBusy ? "Saving..." : "Save Notes"}
          </button>
        </div>
      </Modal>
    </StaggerContainer>
  );
}

export default AppointmentsPage;
