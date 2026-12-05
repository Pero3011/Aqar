import PathNav from "../components/PathNav";
import Gallery from "../components/Gallery";
import PropInfo from "../components/PropInfo";
import ReviewsSection from "../components/ReviewsSection";
import BookingCard from "../components/BookingCard";
import SimilarProps from "../components/SimilarProps";
import {
  FadeInItem,
  StaggerContainer,
} from "../../../components/shared/PageMotion";

// Static property data for this phase. The real API can replace this object
// later without changing how PathNav or Gallery receive their props.
const property = {
  id: "AQR-ZMK-204",
  title: "Modern Nile View Penthouse",
  city: "Cairo",
  neighborhood: "Zamalek",
  location: "Zamalek, Cairo",
  price: 38000,
  status: "Available",
  reference: "AQ-2026-084",
  bedrooms: 3,
  area: 220,
  description: [
    "Positioned on the coveted northern tip of Gezira Island in Zamalek, this 220 m² penthouse offers unobstructed panoramic views of the Nile River from every principal room. Designed for discerning executives and diplomats, the residence pairs Corporate Modern architectural rigor with warm, tactile luxury.",
    "The expansive open-plan reception features floor-to-ceiling acoustic glass, book-matched travertine marble flooring, and a private wrap-around terrace ideal for sunset entertaining. The chef's kitchen is outfitted with honed Calacatta marble countertops and integrated European appliances, while all three en-suite bedrooms feature bespoke oak millwork and smart climate control.",
    "Residents benefit from 24/7 uniformed concierge service, private underground parking for two vehicles, high-speed fiber connectivity, and full Aqar Verified Title documentation for a seamless, transparent lease.",
  ],
  rating: 4.8,
  reviewCount: 22,
  reviews: [
    {
      id: 1,
      author: "Tariq El-Masry",
      date: "Feb 14, 2025",
      rating: 5,
      text: "The Nile view from the terrace is genuinely breathtaking, especially at dusk. Acoustic insulation is top-notch — completely quiet inside despite being in central Zamalek.",
    },
    {
      id: 2,
      author: "Nadia Mansour",
      date: "Jan 28, 2025",
      rating: 5,
      text: "Immaculate marble finishes and a very responsive building concierge. The 3D tour matched the actual layout 100% when I visited.",
    },
    {
      id: 3,
      author: "Dr. Hisham Farid",
      date: "Jan 09, 2025",
      rating: 4,
      text: "Spacious master suite and a well-equipped kitchen. Underground parking is a huge plus for Zamalek.",
    },
  ],
  galleryImages: [
    {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuD3UWZ2C69awDFv9Y1dPUkAvvSTaXFMZQ2L-z9V7DvH0hrMfeTNtJlDbOvFVugjyau5_9yoI8YBDDMkwI70n7dJBuPBLj7xRkAYNJlZ0X_KJeNfPh_SDWhqwCNb3fsK4795DW6nOHxYwzkoxEY3hLDVZeuFEfXwGSYbDaP1GckC8F9EB4xwqunFaKksZ9g8SYbajuKHbEALdgv2p5KFWqR3EYjV1VZRDCQskc9dX4M",
      alt: "Modern Nile View Penthouse living room with floor-to-ceiling windows overlooking the Nile River",
    },
    {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQAu40RfeZn14qwRyAUGFCffiHwutoNaXzDniSp5ymz0d_mEn6MUbfYf2x48XEAp1Ddh2rzDzzarKV7kQuuUu30WVyFXDPzb-zjC8nfQ2vawC8rGp3GX3D_KgNRMjwpw2OcnDEWoZDCervoN6Y5-G8Pqa0o2ZauV_Kv53rFChd0xyhZXDehBEeMhDCDBpXR-XaG7eGUf1tsWocl_n0PVi2pdV_j_knJChRxfZqHiE",
      alt: "Private wrap-around terrace overlooking the Nile River at twilight",
    },
    {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDNQ-JwJK_R-eQfP9G9JQ4O8vKF5p9ukZCV9TA_Hi26Mq3KpxOzdKhJIOOQA8YqqowzGYJMZS4ANBkLjpIche1f0aEmVhCfIbI0iQ5vyx-rBENb2DwSJKwEDiqhaY29uBwhJDpCP_LuNl7NCgYKW7Y5jvy1G9O9fpNUM7Vqjo5IvsDbs1Mr4GfTvZOvTHVF5Dn7dQBPUQ5e_SvmDkO4Bq6GpVmTzArc2uzB7MB7wCU",
      alt: "Master bedroom suite with panoramic city and river views",
    },
    {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBzVdRyGc_18TwgQLErvfAU_RL3fs8TUIEYpBWDraFFib5ZUrLwc8laznV4qDx9-_uiLG0jNpis9TADNnLO2nYhhKgVqfYPPotOYTJXkIPtledtSaFO0PLQ81FDOhv6AqCoX7StdF6TkJUosD1tP2uprkdnU63DVCjVfnOr1c2id2JjcqHPJc1us_P6XryDLhWVSmivVaUv-UKhZVAyaDVzaFBiZl-cEHSyBpQESWM",
      alt: "Minimalist kitchen with a marble island and brushed gold fixtures",
    },
    {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuA7dCGW3LAOaKdKk166wbj53G47P7VDDxfq5EVB-1QmOdxcD373uG7eGFsL0ovlabRX9dOXGDfAzn_KcScE_q_hq_n0Dr_Gr6SFtosa10nrRPSjs6bHQGLH4EQAzKRLq0YBEEJHlKKlft4kICh-EzHpMSSv3h5-19-6Nm68fCWE4x1x1DijCgRI09tY0kWaPsLQvzswgLNvHi1UkqQmr7c0EuN56iMRzdt3T9H1EaM",
      alt: "Spa-inspired master bathroom with a freestanding soaking tub",
    },
  ],
  tourPanorama:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuA1yw52A-BIqTulMON7FmXyXZaeDiZVMjKQkxYpYK_jKepfD5gCZINEuM13XigtIYLlCughiRYSIIWIW6Gopnio7h_utkatPivduV7ixKi7aNYpb-2cNCOIFlew7NCTS3YoSlJqoTcjuC28NcOBaC2p2_XZjLHbJ92g2qhSsX1J3TieGTY0Yeql98EsgauJAfoOJvBIpcewr2xqFsE9ZUrb-WDjfhGERQ1uwqQojw8",
  tourPanoramaAlt:
    "360-degree panorama of the penthouse living and dining space with Nile River views",
};

function DetailsPage() {
  return (
    <StaggerContainer
      stagger={0.1}
      className="mx-auto w-full max-w-7xl space-y-6"
    >
      <FadeInItem>
        <PathNav property={property} />
      </FadeInItem>

      <FadeInItem>
        <Gallery
          images={property.galleryImages}
          panoramaImage={property.tourPanorama}
          panoramaAlt={property.tourPanoramaAlt}
        />
      </FadeInItem>

      {/* Main content: two-thirds details on the left, sticky booking card
          on the right. The plain grid wrapper keeps position: sticky working;
          the animated items live inside each column instead. */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <div className="flex min-w-0 flex-col gap-6 lg:col-span-8">
          <FadeInItem>
            <PropInfo property={property} />
          </FadeInItem>

          <FadeInItem>
            <ReviewsSection
              reviews={property.reviews}
              averageRating={property.rating}
              reviewCount={property.reviewCount}
            />
          </FadeInItem>
        </div>

        <aside className="lg:sticky lg:top-6 lg:col-span-4">
          <FadeInItem>
            <BookingCard property={property} />
          </FadeInItem>
        </aside>
      </div>

      <FadeInItem>
        <SimilarProps />
      </FadeInItem>
    </StaggerContainer>
  );
}

export default DetailsPage;
