import { BedDouble, Ruler } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import Pagination from "../../../../components/shared/Pagination";
import { ErrorState, LoadingState } from "../../../../components/shared/DataState";
import { defaultInventoryFilters } from "./InventoryFilterBar";

function matchesPriceRange(price, range) {
  switch (range) {
    case "15k-30k": return price >= 15000 && price <= 30000;
    case "30k-60k": return price > 30000 && price <= 60000;
    case "60k+": return price > 60000;
    default: return true;
  }
}

function matchesBedrooms(bedrooms, selected) {
  if (selected === "any") return true;
  const count = Number(bedrooms || 0);
  if (selected === "4+") return count >= 4;
  return count === Number(selected);
}

function InventoryTable({
  properties = [],
  filters = defaultInventoryFilters,
  loading,
  error,
  onRetry,
  onStatusChange,
}) {
  const [selectedIds, setSelectedIds] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [busyId, setBusyId] = useState(null);
  const [actionError, setActionError] = useState("");

  // Frontend filtering (no server-side filter params used).
  const filteredProperties = useMemo(() => {
    const query = String(filters.search || "").trim().toLowerCase();
    const status = filters.status || "all";
    const city = filters.city || "all";
    const neighborhood = filters.neighborhood || "all";

    return (properties || []).filter((property) => {
      if (status !== "all" && property.status?.toLowerCase() !== status) return false;
      if (city !== "all" && String(property.city || "").toLowerCase() !== city.toLowerCase()) return false;
      if (neighborhood !== "all" && String(property.neighborhood || "").toLowerCase() !== neighborhood.toLowerCase()) return false;
      if (!matchesBedrooms(property.bedrooms, filters.bedrooms)) return false;
      if (!matchesPriceRange(Number(property.price || 0), filters.priceRange)) return false;
      if (query) {
        const hay = [property.title, property.city, property.neighborhood, property.reference]
          .map((v) => String(v || "").toLowerCase())
          .join(" ");
        if (!hay.includes(query)) return false;
      }
      return true;
    });
  }, [properties, filters]);

  // Frontend pagination
  const totalPages = Math.max(1, Math.ceil(filteredProperties.length / perPage));
  const safePage = Math.min(currentPage, totalPages);
  const pageItems = filteredProperties.slice((safePage - 1) * perPage, safePage * perPage);

  useEffect(() => {
    if (currentPage !== safePage) setCurrentPage(safePage);
  }, [currentPage, safePage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  const allSelected =
    pageItems.length > 0 && pageItems.every((item) => selectedIds.includes(item.id));

  const toggleSelectAll = () => {
    const pageIds = pageItems.map((item) => item.id);
    setSelectedIds((prev) =>
      allSelected
        ? prev.filter((id) => !pageIds.includes(id))
        : [...new Set([...prev, ...pageIds])],
    );
  };

  const toggleSelectRow = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleToggleStatus = async (property) => {
    if (!onStatusChange || busyId) return;
    const nextStatus = property.status === "Available" ? "Rented" : "Available";
    try {
      setBusyId(property.id);
      setActionError("");
      await onStatusChange(property.id, nextStatus);
    } catch (err) {
      setActionError(err?.message || "Could not update property status.");
    } finally {
      setBusyId(null);
    }
  };

  if (loading) return <LoadingState message="Loading inventory..." />;
  if (error) return <ErrorState message={error} onRetry={onRetry} />;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-medium overflow-hidden">
      {actionError && (
        <p role="alert" className="px-5 py-3 text-sm font-medium text-red-600 bg-red-50 border-b border-red-100">
          {actionError}
        </p>
      )}

      {/* Responsive Table Wrapper */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[780px] text-left border-collapse">
          <thead>
            <tr className="bg-neutral/70 border-b border-gray-100 text-[11px] font-bold uppercase tracking-wider text-subText">
              <th className="py-3.5 px-4 w-10">
                <input
                  type="checkbox"
                  aria-label="Select all properties"
                  checked={allSelected}
                  onChange={toggleSelectAll}
                  className="w-4 h-4 rounded accent-primary cursor-pointer"
                />
              </th>
              <th className="py-3.5 px-3">Property &amp; Reference</th>
              <th className="py-3.5 px-3">Location</th>
              <th className="py-3.5 px-3">Monthly Rate</th>
              <th className="py-3.5 px-3">Specifications</th>
              <th className="py-3.5 px-4">Listing Status</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {pageItems.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-10 text-center text-sm text-subText">
                  No properties match your filters.
                </td>
              </tr>
            ) : (
              pageItems.map((property) => {
                const isAvailable = property.status === "Available";
                return (
                  <tr
                    key={property.id}
                    className="hover:bg-neutral/40 transition-colors"
                  >
                    {/* Checkbox */}
                    <td className="py-4 px-4">
                      <input
                        type="checkbox"
                        aria-label={`Select ${property.title}`}
                        checked={selectedIds.includes(property.id)}
                        onChange={() => toggleSelectRow(property.id)}
                        className="w-4 h-4 rounded accent-primary cursor-pointer"
                      />
                    </td>

                    {/* Property & Reference */}
                    <td className="py-4 px-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={property.image}
                          alt={property.title}
                          className="w-16 h-11 rounded-lg object-cover shrink-0 bg-gray-100"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-primary truncate">
                            {property.title}
                          </p>
                          <span className="text-xs font-medium text-[#7D5700]">
                            #{property.reference}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Location */}
                    <td className="py-4 px-3">
                      <p className="text-sm font-semibold text-primary">
                        {property.neighborhood}
                      </p>
                      <p className="text-xs text-subText">{property.city}</p>
                    </td>

                    {/* Monthly Rate */}
                    <td className="py-4 px-3 whitespace-nowrap">
                      <p
                        className={`text-sm font-bold ${
                          isAvailable ? "text-[#7D5700]" : "text-primary"
                        }`}
                      >
                        EGP {Number(property.price || 0).toLocaleString()}
                      </p>
                      <p className="text-[11px] text-subText">per month</p>
                    </td>

                    {/* Specifications */}
                    <td className="py-4 px-3 whitespace-nowrap">
                      <div className="flex items-center gap-4 text-xs font-semibold text-primary">
                        <span className="inline-flex items-center gap-1.5">
                          <BedDouble size={15} className="text-subText" />
                          <span>{property.bedrooms} Beds</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Ruler size={15} className="text-subText" />
                          <span>{property.area} m²</span>
                        </span>
                      </div>
                    </td>

                    {/* Listing Status */}
                    <td className="py-4 px-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase ${
                            isAvailable
                              ? "bg-amber-50 text-[#7D5700]"
                              : "bg-gray-100 text-subText"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              isAvailable ? "bg-[#7D5700]" : "bg-gray-400"
                            }`}
                          />
                          <span>{property.status}</span>
                        </span>

                        {/* Status Toggle (API-backed) */}
                        <button
                          type="button"
                          role="switch"
                          aria-checked={isAvailable}
                          aria-label={`Toggle status for ${property.title}`}
                          disabled={busyId === property.id}
                          onClick={() => handleToggleStatus(property)}
                          className={`relative w-10 h-5.5 rounded-full transition-colors p-0.5 disabled:opacity-50 ${
                            isAvailable ? "bg-[#F4BE5D]" : "bg-gray-300"
                          }`}
                        >
                          <span
                            className={`block w-4.5 h-4.5 rounded-full transition-transform ${
                              isAvailable
                                ? "translate-x-4.5 bg-primary"
                                : "translate-x-0 bg-white"
                            }`}
                          />
                        </button>
                      </div>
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
        totalItems={filteredProperties.length}
        perPage={perPage}
        itemLabel="properties"
        onPageChange={setCurrentPage}
        onPerPageChange={(value) => {
          setPerPage(value);
          setCurrentPage(1);
        }}
      />
    </div>
  );
}

export default InventoryTable;
