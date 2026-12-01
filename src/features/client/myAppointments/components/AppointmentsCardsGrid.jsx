import AppointmentsCards from "./AppointmentsCards";

const cards = [
  {
    id: 1,
    reference: "A4Q-09210",
    title: "Modern Nile View Penthouse",
    location: "Gezira Island, Zamalek, Cairo",
    price: 38000,
    priceUnit: "mo",
    propertyDetails: {
      area: 202,
      bedrooms: 3,
    },
    status: "Confirmed",
    image:
      "https://media.istockphoto.com/id/2155879454/photo/this-is-an-exterior-photo-of-a-home-for-sale-in-beverly-hills-ca.jpg?s=612x612&w=0&k=20&c=uSKacMQvmaYX5Pf5Br7pUfErYQbNt_UWXRTjfwrdSDQ=",

    appointment: {
      date: "Feb 18, 2025",
      time: "02:00 PM - 03:00 PM",
      advisor: "Tarek Nour (Senior)",
      meetingPoint:
        "Building Concierge Desk, 14 Gezirа St, Zamalek (Valet available).",
      clientNotes:
        "Interested in lease terms and 2 reserved underground parking slots.",
      requestedOn: "Feb 13, 2025",
    },

    actions: ["Cancel Viewing", "Reschedule", "View Property"],
  },

  {
    id: 2,
    reference: "A4Q-04182",
    title: "Katameya Heights Duplex",
    location: "Fifth Settlement, New Cairo",
    price: 45000,
    priceUnit: "mo",
    propertyDetails: {
      area: 240,
      bedrooms: 4,
    },
    status: "Confirmed (Completed)",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrTCFoUxDd36DzbsmY72-GE6SITNtOOwqQqEkq5A3amNAUM4WpfOcFSls&s=10",

    appointment: {
      date: "Feb 10, 2025",
      time: "11:00 AM - 12:00 PM",
      status: "Walkthrough Finished",
      notes:
        "Discussed corporate lease agreement and pet policies for duplex garden.",
      requestedOn: "Feb 05, 2025",
    },

    actions: ["View Property", "Write a Review"],
  },

  {
    id: 3,
    reference: "A4Q-70349",
    title: "Degla Garden Residence",
    location: "Degla, Maadi, Cairo",
    price: 32000,
    priceUnit: "mo",
    propertyDetails: {
      area: 210,
      bedrooms: 3,
    },
    status: "Pending Verification",
    image:
      "https://media.istockphoto.com/id/2155879454/photo/this-is-an-exterior-photo-of-a-home-for-sale-in-beverly-hills-ca.jpg?s=612x612&w=0&k=20&c=uSKacMQvmaYX5Pf5Br7pUfErYQbNt_UWXRTjfwrdSDQ=",

    appointment: {
      notice:
        "Under review by property owner. Confirmation & key dispatch expected within 4 business hours.",
      date: "Feb 22, 2025",
      time: "04:00 PM",
      notes:
        "Weekend viewing preferred. Please ensure balcony access is unlocked.",
      requestedOn: "Feb 15, 2025",
    },

    actions: ["Cancel Request", "Edit Request Notes", "View Details"],
  },

  {
    id: 4,
    reference: "A4Q-71044",
    title: "Boutique Compound Residence",
    location: "El Gueiza District, Sheikh Zayed, Giza",
    price: 22000,
    priceUnit: "mo",
    propertyDetails: {
      area: 185,
      bedrooms: 3,
    },
    status: "Pending Verification",
    image:
      "https://media.istockphoto.com/id/2155879454/photo/this-is-an-exterior-photo-of-a-home-for-sale-in-beverly-hills-ca.jpg?s=612x612&w=0&k=20&c=uSKacMQvmaYX5Pf5Br7pUfErYQbNt_UWXRTjfwrdSDQ=",

    appointment: {
      date: "Feb 24, 2025",
      time: "10:00 AM",
      notes:
        "Family walkthrough with two children. Please advise if compound amenities are accessible.",
      requestedOn: "Feb 16, 2025",
    },

    actions: ["Cancel Request", "View Details"],
  },

  {
    id: 5,
    reference: "A4Q-05281",
    title: "Gleem Waterfront Panoramic Flat",
    location: "San Stefano Corniche, Alexandria",
    price: 30000,
    priceUnit: "mo",
    propertyDetails: {
      area: 240,
      bedrooms: 2,
    },
    status: "Confirmed & Reviewed",
    image: "/images/properties/gleem-waterfront.jpg",

    review: {
      rating: 5.0,
      maxRating: 5.0,
      comment:
        "Flawless panoramic sea view, extremely punctual property broker, and clear lease contract terms.",
      reviewedOn: "Jan 30, 2025",
    },

    appointment: {
      walkthroughDate: "Jan 28, 2025",
      walkthroughTime: "01:00 PM",
      requestedOn: "Jan 20, 2025",
    },

    actions: ["View Review", "View Property"],
  },

  {
    id: 6,
    reference: "A4Q-55110",
    title: "Contemporary Furnished Flat",
    location: "Degla, Maadi, Cairo",
    price: 18500,
    priceUnit: "mo",
    propertyDetails: {
      area: 140,
      bedrooms: 2,
    },
    status: "Cancelled",
    image:
      "https://media.istockphoto.com/id/2155879454/photo/this-is-an-exterior-photo-of-a-home-for-sale-in-beverly-hills-ca.jpg?s=612x612&w=0&k=20&c=uSKacMQvmaYX5Pf5Br7pUfErYQbNt_UWXRTjfwrdSDQ=/images/properties/contemporary-flat.jpg",

    cancellation: {
      reason:
        "Client rescheduled due to domestic travel conflict. Slot automatically released back to inventory.",
      originallyScheduled: "Jan 13, 2025",
      originallyScheduledTime: "12:00 PM",
      cancelledOn: "Jan 16, 2025",
    },

    actions: ["Remove from History", "Re-book Viewing"],
  },
];

function AppointmentsCardsGrid() {
    return <div className="grid grid-rows-6 gap-2">
        {cards.map((card, index) => (
            <AppointmentsCards key={index} {...card} />
      ))}
  </div>;
}

export default AppointmentsCardsGrid;
