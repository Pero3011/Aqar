export const dashboardOccupancyData = [
  {
    name: "Available",
    value: 84,
    percent: "59.2%",
    color: "#38B57C",
    dotColor: "bg-[#38B57C]",
  },
  {
    name: "Rented",
    value: 58,
    percent: "40.8%",
    color: "#0B1F3A",
    dotColor: "bg-primary",
  },
];

export const dashboardRevenueData = [
  { month: "Sep", revenue: 1.9, label: "", active: false },
  { month: "Oct", revenue: 2.38, label: "", active: false },
  { month: "Nov", revenue: 2.32, label: "", active: false },
  { month: "Dec", revenue: 2.32, label: "", active: false },
  { month: "Jan", revenue: 2.32, label: "", active: false },
  { month: "Feb", revenue: 2.46, label: "2.46M", active: true },
];

export const dashboardViewingFunnelData = [
  {
    count: 48,
    label: "Confirmed",
    boxColor: "bg-emerald-50",
    textColor: "text-emerald-800",
  },
  {
    count: 14,
    label: "Pending",
    boxColor: "bg-amber-50",
    textColor: "text-amber-800",
  },
  {
    count: 6,
    label: "Cancelled",
    boxColor: "bg-rose-50",
    textColor: "text-rose-800",
  },
];

export const dashboardTerritoryData = [
  { name: "New Cairo", count: 46, barWidth: "w-[36%]" },
  { name: "Zamalek", count: 32, barWidth: "w-[26%]" },
  { name: "Maadi", count: 28, barWidth: "w-[22%]" },
  { name: "Sheikh Zayed", count: 22, barWidth: "w-[17%]" },
  { name: "Alexandria Waterfront", count: 14, barWidth: "w-[11%]" },
];

export const dashboardRecentViewingRequests = [
  {
    initials: "KM",
    avatarClass: "bg-primary text-white",
    clientName: "Karim Mansour",
    clientEmail: "karim.mansour@gmail.com",
    propertyImage: "/images/property-placeholder.svg",
    propertyTitle: "Nile View Penthouse",
    propertyLocation: "Zamalek, Cairo",
    date: "Feb 18, 2025",
    time: "2:00 PM",
    status: "Confirmed",
  },
  {
    initials: "LM",
    avatarClass: "bg-amber-100 text-[#7D5700]",
    clientName: "Laila Mostafa",
    clientEmail: "laila.m@aucegypt.edu",
    propertyImage: "/images/property-placeholder.svg",
    propertyTitle: "Katameya Heights Duplex",
    propertyLocation: "New Cairo",
    date: "Feb 19, 2025",
    time: "11:00 AM",
    status: "Pending",
  },
  {
    initials: "OS",
    avatarClass: "bg-gray-200 text-primary",
    clientName: "Omar Sherif",
    clientEmail: "o.sherif@cibeg.com",
    propertyImage: "/images/property-placeholder.svg",
    propertyTitle: "Degla Garden Flat",
    propertyLocation: "Maadi, Cairo",
    date: "Feb 20, 2025",
    time: "4:00 PM",
    status: "Pending",
  },
  {
    initials: "YF",
    avatarClass: "bg-primary text-white",
    clientName: "Youssef Fahmy",
    clientEmail: "y.fahmy@vodafone.com",
    propertyImage: "/images/property-placeholder.svg",
    propertyTitle: "Boutique Compound Residence",
    propertyLocation: "Sheikh Zayed",
    date: "Feb 21, 2025",
    time: "10:00 AM",
    status: "Confirmed",
  },
  {
    initials: "DA",
    avatarClass: "bg-gray-200 text-primary",
    clientName: "Dina El-Alfy",
    clientEmail: "dina.alfy@gmail.com",
    propertyImage: "/images/property-placeholder.svg",
    propertyTitle: "Contemporary Furnished Flat",
    propertyLocation: "Maadi, Cairo",
    date: "Feb 16, 2025",
    time: "12:00 PM",
    status: "Cancelled",
  },
];

export const dashboardNewlyListed = [
  {
    title: "Riverside Loft 402",
    details: "Zamalek • 2 Beds • 140 sqm",
    price: "EGP 42,000",
    timeAgo: "2h ago",
    image: "/images/property-placeholder.svg",
  },
  {
    title: "Mivida Twin House",
    details: "New Cairo • 4 Beds • 310 sqm",
    price: "EGP 95,000",
    timeAgo: "Yesterday",
    image: "/images/property-placeholder.svg",
  },
  {
    title: "Allegria Golf Duplex",
    details: "Sheikh Zayed • 3 Beds • 260 sqm",
    price: "EGP 78,000",
    timeAgo: "3d ago",
    image: "/images/property-placeholder.svg",
  },
  {
    title: "Corniche Sea View",
    details: "Gleem, Alex • 3 Beds • 190 sqm",
    price: "EGP 36,000",
    timeAgo: "4d ago",
    image: "/images/property-placeholder.svg",
  },
];
