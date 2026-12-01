import { BedDouble, Ruler } from "lucide-react";
import { useState } from "react";
import Pagination from "../../../../components/shared/Pagination";

const initialProperties = [
  {
    id: "AQ-9421",
    title: "Modern Nile View Penthouse",
    district: "Zamalek",
    governorate: "Cairo Governorate",
    rate: 38000,
    beds: 3,
    area: 220,
    available: true,
    image:
      "https://media.istockphoto.com/id/2155879454/photo/this-is-an-exterior-photo-of-a-home-for-sale-in-beverly-hills-ca.jpg?s=612x612&w=0&k=20&c=uSKacMQvmaYX5Pf5Br7pUfErYQbNt_UWXRTjfwrdSDQ=",
  },
  {
    id: "AQ-8051",
    title: "Katameya Heights Duplex",
    district: "New Cairo",
    governorate: "Cairo Governorate",
    rate: 45000,
    beds: 4,
    area: 260,
    available: true,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrTCFoUxDd36DzbsmY72-GE6SITNtOOwqQqEkq5A3amNAUM4WpfOcFSls&s=10",
  },
  {
    id: "AQ-7319",
    title: "Degla Garden Residence",
    district: "Degla, Maadi",
    governorate: "Cairo Governorate",
    rate: 32000,
    beds: 3,
    area: 195,
    available: true,
    image:
      "https://media.istockphoto.com/id/2155879454/photo/this-is-an-exterior-photo-of-a-home-for-sale-in-beverly-hills-ca.jpg?s=612x612&w=0&k=20&c=uSKacMQvmaYX5Pf5Br7pUfErYQbNt_UWXRTjfwrdSDQ=",
  },
  {
    id: "AQ-6210",
    title: "Contemporary Furnished Flat",
    district: "Degla, Maadi",
    governorate: "Cairo Governorate",
    rate: 18500,
    beds: 2,
    area: 140,
    available: false,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrTCFoUxDd36DzbsmY72-GE6SITNtOOwqQqEkq5A3amNAUM4WpfOcFSls&s=10",
  },
  {
    id: "AQ-5540",
    title: "Gleem Waterfront Panoramic Flat",
    district: "San Stefano",
    governorate: "Alexandria",
    rate: 30000,
    beds: 3,
    area: 210,
    available: true,
    image:
      "https://media.istockphoto.com/id/2155879454/photo/this-is-an-exterior-photo-of-a-home-for-sale-in-beverly-hills-ca.jpg?s=612x612&w=0&k=20&c=uSKacMQvmaYX5Pf5Br7pUfErYQbNt_UWXRTjfwrdSDQ=",
  },
  {
    id: "AQ-4188",
    title: "Boutique Compound Residence",
    district: "Sheikh Zayed",
    governorate: "Giza",
    rate: 22000,
    beds: 3,
    area: 185,
    available: true,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrTCFoUxDd36DzbsmY72-GE6SITNtOOwqQqEkq5A3amNAUM4WpfOcFSls&s=10",
  },
  {
    id: "AQ-3920",
    title: "Mivida Twin Villa",
    district: "5th Settlement",
    governorate: "New Cairo",
    rate: 95000,
    beds: 4,
    area: 310,
    available: true,
    image:
      "https://media.istockphoto.com/id/2155879454/photo/this-is-an-exterior-photo-of-a-home-for-sale-in-beverly-hills-ca.jpg?s=612x612&w=0&k=20&c=uSKacMQvmaYX5Pf5Br7pUfErYQbNt_UWXRTjfwrdSDQ=",
  },
  {
    id: "AQ-2104",
    title: "Corniche Seafront Flat",
    district: "Gleem",
    governorate: "Alexandria",
    rate: 36000,
    beds: 3,
    area: 190,
    available: false,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrTCFoUxDd36DzbsmY72-GE6SITNtOOwqQqEkq5A3amNAUM4WpfOcFSls&s=10",
  },
];

function InventoryTable() {
  const [properties, setProperties] = useState(initialProperties);
  const [selectedIds, setSelectedIds] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  const allSelected =
    properties.length > 0 && selectedIds.length === properties.length;

  const toggleSelectAll = () => {
    setSelectedIds(allSelected ? [] : properties.map((item) => item.id));
  };

  const toggleSelectRow = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const toggleAvailability = (id) => {
    setProperties((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, available: !item.available } : item,
      ),
    );
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-medium overflow-hidden">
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
            {properties.map((property) => (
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
                        #{property.id}
                      </span>
                    </div>
                  </div>
                </td>

                {/* Location */}
                <td className="py-4 px-3">
                  <p className="text-sm font-semibold text-primary">
                    {property.district}
                  </p>
                  <p className="text-xs text-subText">{property.governorate}</p>
                </td>

                {/* Monthly Rate */}
                <td className="py-4 px-3 whitespace-nowrap">
                  <p
                    className={`text-sm font-bold ${
                      property.available ? "text-[#7D5700]" : "text-primary"
                    }`}
                  >
                    EGP {property.rate.toLocaleString()}
                  </p>
                  <p className="text-[11px] text-subText">per month</p>
                </td>

                {/* Specifications */}
                <td className="py-4 px-3 whitespace-nowrap">
                  <div className="flex items-center gap-4 text-xs font-semibold text-primary">
                    <span className="inline-flex items-center gap-1.5">
                      <BedDouble size={15} className="text-subText" />
                      <span>{property.beds} Beds</span>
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
                        property.available
                          ? "bg-amber-50 text-[#7D5700]"
                          : "bg-gray-100 text-subText"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          property.available ? "bg-[#7D5700]" : "bg-gray-400"
                        }`}
                      />
                      <span>
                        {property.available ? "Available" : "Rented"}
                      </span>
                    </span>

                    {/* Status Toggle */}
                    <button
                      type="button"
                      role="switch"
                      aria-checked={property.available}
                      aria-label={`Toggle status for ${property.title}`}
                      onClick={() => toggleAvailability(property.id)}
                      className={`relative w-10 h-5.5 rounded-full transition-colors p-0.5 ${
                        property.available ? "bg-[#F4BE5D]" : "bg-gray-300"
                      }`}
                    >
                      <span
                        className={`block w-4.5 h-4.5 rounded-full transition-transform ${
                          property.available
                            ? "translate-x-4.5 bg-primary"
                            : "translate-x-0 bg-white"
                        }`}
                      />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Reusable Pagination */}
      <Pagination
        currentPage={currentPage}
        totalItems={142}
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
