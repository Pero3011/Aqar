import {
  Calendar,
  CalendarCheck,
  CheckCircle2,
  MessageSquare,
} from "lucide-react";
import { useState } from "react";
import Pagination from "../../../../components/shared/Pagination";

const advisors = [
  "Tarek Nour (Senior Advisor)",
  "Sarah Hegazy (Zayed & Cairo)",
  "Omar Kabil (Maadi Lead)",
  "Tarek Nour",
];

const initialRequests = [
  {
    id: "AQ-9421",
    initials: "KM",
    avatarClass: "bg-primary text-white",
    clientName: "Karim Mansour",
    badge: "Verified",
    badgeClass: "bg-amber-50 text-[#7D5700]",
    email: "karim.mansour@gmail.com",
    phone: "+20 100 123 4567",
    propertyTitle: "Modern Nile View Penthouse",
    location: "Zamalek, Cairo",
    price: "EGP 38,000 / mo",
    image:
      "https://media.istockphoto.com/id/2155879454/photo/this-is-an-exterior-photo-of-a-home-for-sale-in-beverly-hills-ca.jpg?s=612x612&w=0&k=20&c=uSKacMQvmaYX5Pf5Br7pUfErYQbNt_UWXRTjfwrdSDQ=",
    date: "Tomorrow, Feb 18, 2025",
    time: "02:00 PM - 03:00 PM (1h Slot)",
    note: '"Interested in corporate lease terms and 2 reserved underground parking slots."',
    concierge: "Tarek Nour (Senior Advisor)",
    conciergeStatus: "Slot Available on Calendar",
    conciergeEditable: true,
    status: "Pending Review",
  },
  {
    id: "AQ-8419",
    initials: "LM",
    avatarClass: "bg-bgLight text-primary",
    clientName: "Laila Mostafa",
    badge: "Pre-Approved",
    badgeClass: "bg-bgLight text-primary",
    email: "laila.m@aucegypt.edu",
    phone: "+20 112 984 5512",
    propertyTitle: "Katameya Heights Duplex",
    location: "New Cairo",
    price: "EGP 45,000 / mo",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrTCFoUxDd36DzbsmY72-GE6SITNtOOwqQqEkq5A3amNAUM4WpfOcFSls&s=10",
    date: "Wed, Feb 19, 2025",
    time: "11:00 AM - 12:00 PM",
    note: '"Looking for immediate move-in by March 1st. Please confirm pet policy."',
    concierge: "Sarah Hegazy (Zayed & Cairo)",
    conciergeStatus: "Available",
    conciergeEditable: true,
    status: "Pending Review",
  },
  {
    id: "AQ-7934",
    initials: "OS",
    avatarClass: "bg-bgLight text-primary",
    clientName: "Omar Sherif",
    badge: null,
    email: "o.sherif@cibeg.com",
    phone: "+20 122 341 8890",
    propertyTitle: "Degla Garden Residence",
    location: "Degla, Maadi",
    price: "EGP 32,000 / mo",
    image:
      "https://media.istockphoto.com/id/2155879454/photo/this-is-an-exterior-photo-of-a-home-for-sale-in-beverly-hills-ca.jpg?s=612x612&w=0&k=20&c=uSKacMQvmaYX5Pf5Br7pUfErYQbNt_UWXRTjfwrdSDQ=",
    date: "Thu, Feb 20, 2025",
    time: "04:00 PM - 05:00 PM",
    note: '"Weekend viewing preferred. Please ensure terrace access is unlocked."',
    concierge: "Omar Kabil (Maadi Lead)",
    conciergeStatus: "Available",
    conciergeEditable: true,
    status: "Pending Review",
  },
  {
    id: "AQ-7104",
    initials: "YF",
    avatarClass: "bg-bgLight text-primary",
    clientName: "Youssef Fahmy",
    badge: null,
    email: "y.fahmy@vodafone.com",
    phone: "+20 106 554 2219",
    propertyTitle: "Boutique Compound Residence",
    location: "Sheikh Zayed, Giza",
    price: "EGP 22,000 / mo",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrTCFoUxDd36DzbsmY72-GE6SITNtOOwqQqEkq5A3amNAUM4WpfOcFSls&s=10",
    date: "Fri, Feb 21, 2025",
    time: "10:00 AM (Confirmed Slot)",
    note: "Visitor pass sent to Sheikh Zayed Security Gate 2.",
    concierge: "Tarek Nour",
    conciergeStatus: "Assigned & Notified",
    conciergeEditable: false,
    status: "Confirmed",
  },
  {
    id: "AQ-5511",
    initials: "DA",
    avatarClass: "bg-gray-100 text-subText",
    clientName: "Dina El-Alfy",
    badge: null,
    email: "dina.alfy@gmail.com",
    phone: "+20 100 443 1187",
    propertyTitle: "Contemporary Furnished Flat",
    location: "Degla, Maadi",
    price: "EGP 18,500 / mo",
    image:
      "https://media.istockphoto.com/id/2155879454/photo/this-is-an-exterior-photo-of-a-home-for-sale-in-beverly-hills-ca.jpg?s=612x612&w=0&k=20&c=uSKacMQvmaYX5Pf5Br7pUfErYQbNt_UWXRTjfwrdSDQ=",
    date: "Sun, Feb 16, 2025 • 12:00 PM",
    time: null,
    cancellationNote:
      '"Client cancelled due to travel conflict. Unit released back to available slots."',
    concierge: "None (Cancelled)",
    conciergeStatus: null,
    conciergeEditable: false,
    status: "Cancelled",
  },
];

const statusBadgeStyles = {
  "Pending Review": "bg-amber-50 text-[#7D5700]",
  Confirmed: "bg-emerald-50 text-emerald-700",
  Cancelled: "bg-rose-50 text-rose-700",
};

function RequestsTable() {
  const [requests, setRequests] = useState(initialRequests);
  const [currentPage, setCurrentPage] = useState(1);

  const handleConciergeChange = (id, value) => {
    setRequests((prev) =>
      prev.map((item) => (item.id === id ? { ...item, concierge: value } : item)),
    );
  };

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
              <th className="py-3.5 px-4">Assigned Concierge</th>
              <th className="py-3.5 px-5">Status</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {requests.map((req) => {
              const isCancelled = req.status === "Cancelled";
              const isConfirmed = req.status === "Confirmed";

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
                        <div className="flex flex-wrap items-center gap-1.5">
                          <p className="text-sm font-bold text-primary">
                            {req.clientName}
                          </p>
                          {req.badge && (
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${req.badgeClass}`}
                            >
                              {req.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-subText mt-0.5">
                          {req.email}
                        </p>
                        <p className="text-[11px] text-subText mt-0.5">
                          {req.phone}
                        </p>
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
                          Ref #{req.id} • {req.location}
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

                      {req.cancellationNote && (
                        <div className="bg-rose-50/70 rounded-lg p-2.5 text-xs text-rose-700 mt-0.5">
                          <span className="font-bold">Cancellation Note: </span>
                          <span>{req.cancellationNote}</span>
                        </div>
                      )}
                    </div>
                  </td>

                  {/* Assigned Concierge */}
                  <td className="py-5 px-4">
                    {req.conciergeEditable ? (
                      <div className="flex flex-col gap-1.5">
                        <select
                          aria-label={`Assign concierge for ${req.clientName}`}
                          value={req.concierge}
                          onChange={(e) =>
                            handleConciergeChange(req.id, e.target.value)
                          }
                          className="bg-bgLight text-primary text-xs font-semibold px-3 py-2 rounded-lg outline-none cursor-pointer"
                        >
                          {advisors.map((advisor) => (
                            <option key={advisor} value={advisor}>
                              {advisor}
                            </option>
                          ))}
                        </select>
                        {req.conciergeStatus && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700">
                            <CheckCircle2 size={12} className="shrink-0" />
                            <span>{req.conciergeStatus}</span>
                          </span>
                        )}
                      </div>
                    ) : (
                      <div className="flex flex-col gap-1">
                        <p
                          className={`text-xs font-semibold ${
                            isCancelled
                              ? "italic text-subText"
                              : "text-primary"
                          }`}
                        >
                          {req.concierge}
                        </p>
                        {req.conciergeStatus && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700">
                            <CheckCircle2 size={12} className="shrink-0" />
                            <span>{req.conciergeStatus}</span>
                          </span>
                        )}
                      </div>
                    )}
                  </td>

                  {/* Status */}
                  <td className="py-5 px-5 whitespace-nowrap">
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
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Reusable Pagination */}
      <Pagination
        currentPage={currentPage}
        totalItems={14}
        perPage={5}
        itemLabel="active viewing requests"
        onPageChange={setCurrentPage}
      />
    </div>
  );
}

export default RequestsTable;
