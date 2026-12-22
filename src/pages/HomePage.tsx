import HeroStatsTakeover from "@/components/sections/hero/HeroStatsTakeover";
import StatementHighlightQuote from "@/components/sections/statement/StatementHighlightQuote";
import FeaturesRideAlongRows from "@/components/sections/features/FeaturesRideAlongRows";
import GalleryRadialArc from "@/components/sections/gallery/GalleryRadialArc";
import TestimonialHighlightSkip from "@/components/sections/testimonial/TestimonialHighlightSkip";
import MetricsOdometerColumns from "@/components/sections/metrics/MetricsOdometerColumns";
import CtaCheckerFlag from "@/components/sections/statement/CtaCheckerFlag";

export default function HomePage() {
  return (
    <>
      <div id="home" data-webild-section="HeroStatsTakeover" data-webild-section-id="HeroStatsTakeover-1" data-section="home">
        <HeroStatsTakeover
          title="One Place Coiffeur"
          description="Dein Style. Dein Schnitt. Dein Coiffeur. Präzision und erstklassiger Service für den modernen Mann in Orpund."
          stats={[
            {
              value: "4.9",
              label: "Google Sterne"
            },
            {
              value: "75+",
              label: "Bewertungen"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/from-scissors-rake_23-2147778741.jpg"
          imageAlt="scissors and rake on table"
          primaryButton={{
            text: "Preise ansehen",
            href: "#services"
          }}
          secondaryButton={{
            text: "Route planen",
            href: "https://www.google.com/maps/search/?api=1&query=One+Place+Coiffeur+Orpund&query_place_id=ChIJg3rYuAwfjkcRRRtRfhWApn8"
          }}
        />
      </div>

      <div id="statement-highlight-quote-1" data-webild-section="StatementHighlightQuote" data-webild-section-id="StatementHighlightQuote-1" data-section="statement-highlight-quote-1">
        <StatementHighlightQuote
          parts={[
            {
              text: "Bei One Place Coiffeur vereinen wir edles Handwerk mit modernen Trends."
            },
            {
              text: "Präzision und persönlicher Stil",
              highlight: true
            },
            {
              text: "stehen bei jedem Schnitt im Fokus."
            },
            {
              text: "Beste Zufriedenheit",
              highlight: true
            },
            {
              text: "ist unser Anspruch für Ihren besten Look in Orpund."
            }
          ]}
          author={{
            name: "Simon Fischer",
            role: "Inhaber & Coiffeur"
          }}
          photos={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/barber-makes-clean-sectioning-before-cuttin-man-s-hair_1304-2759.jpg",
              imageAlt: "Barber makes clean sectioning before cuttin man's hair"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/barber-tools-wooden-background-table-with-electric-machines_627829-6252.jpg",
              imageAlt: "Barber tools on wooden background table with electric machines"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesRideAlongRows" data-webild-section-id="FeaturesRideAlongRows-1" data-section="services" data-scene>
        <FeaturesRideAlongRows
          title="Unsere Preise"
          items={[
            {
              title: "Herrenschnitt Standard",
              description: "Klassischer Herrenschnitt mit Waschen und Styling nach Ihren Wünschen.",
              meta: "CHF 35.–",
              href: "tel:+41323551222",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-hairstilyst-giving-haircut_23-2148506283.jpg",
              imageAlt: "Front view of hairstilyst giving a haircut"
            },
            {
              title: "Premium Kombination",
              description: "Klassischer Haarschnitt inklusive kompletter Bartpflege und Formgebung.",
              meta: "CHF 55.–",
              href: "tel:+41323551222",
              imageSrc: "https://img.b2bpic.net/free-photo/handsome-hipster-bearded-male-sitting-armchair-barber-shop-while-hairdresser-shaves-his-beard-with-dangerous-razor_613910-18507.jpg",
              imageAlt: "A handsome hipster bearded male sitting in an armchair in a barber shop while hairdresser shaves his beard with a dangerous razor."
            },
            {
              title: "Bartpflege Spezial",
              description: "Grooming, exakte Konturen und Pflege für einen gepflegten Bart.",
              meta: "CHF 25.–",
              href: "tel:+41323551222",
              imageSrc: "https://img.b2bpic.net/free-photo/secret-service-operative-conducing-anti-terrorism-mission-command-center-employing-radar_482257-134688.jpg",
              imageAlt: "Secret service operative conducing anti terrorism mission in command center employing radar"
            }
          ]}
          viewText="Termin"
        />
      </div>

      <div id="gallery" data-webild-section="GalleryRadialArc" data-webild-section-id="GalleryRadialArc-1" data-section="gallery" data-gallery>
        <GalleryRadialArc
          title="Galerie"
          items={[
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NiRoj4b7LOjJnEo353ZcY9v4xS/site/406acf94-9524-43da-8599-6694628e72b0.webp",
              imageAlt: "Interior view of a modern hair salon with two chairs."
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/man-barbershop-salon-doing-haircut-beard-trim_1303-20945.jpg",
              imageAlt: "Man at a barbershop salon doing haircut and beard trim"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/handsome-man-shaving-beard-barbershop_1303-26260.jpg",
              imageAlt: "Handsome man shaving beard at barbershop"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-male-self-care-setting-still-life_23-2150326537.jpg",
              imageAlt: "High angle male self-care setting still life"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-barber-trimming-beard-man_23-2147778859.jpg",
              imageAlt: "Close-up barber trimming beard of man"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/composition-shaving-objects-with-copyspace_23-2148121975.jpg",
              imageAlt: "Composition of shaving objects with copyspace"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/woma-shaving-man-s-beard-barbershop_1157-27174.jpg",
              imageAlt: "Woma shaving man's beard in a barbershop"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/hairdresser-taking-care-client-s-hair_23-2148940864.jpg",
              imageAlt: "Hairdresser taking care of a client's hair"
            }
          ]}
        />
      </div>

      <div id="testimonial-highlight-skip" data-webild-section="TestimonialHighlightSkip" data-webild-section-id="TestimonialHighlightSkip-1" data-section="testimonial-highlight-skip">
        <TestimonialHighlightSkip
          title="Was Kunden sagen"
          ariaLabel="Kundenstimmen und Erfahrungen"
          interval={5000}
          items={[
            {
              quote: "Bester Coiffeur in der *Region Orpund*!",
              name: "Markus S.",
              role: "Stammkunde",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-bearded-hair-stylist-conversing-with-elderly-client-salon_23-2148182002.jpg",
              imageAlt: "barber talking to client at counter"
            },
            {
              quote: "Präziser Schnitt und *sehr freundlicher Service*.",
              name: "Thomas H.",
              role: "Kunde",
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-man-hair-salon_23-2150665451.jpg",
              imageAlt: "two men taking a selfie"
            },
            {
              quote: "Hier wird *Handwerk gross geschrieben*.",
              name: "David W.",
              role: "Kunde",
              imageSrc: "https://img.b2bpic.net/free-photo/latino-hair-salon-owner-taking-care-client_23-2150286037.jpg",
              imageAlt: "barber smiling at the camera"
            },
            {
              quote: "Top Ambiente, *sehr empfehlenswert*.",
              name: "Lukas B.",
              role: "Kunde",
              imageSrc: "https://img.b2bpic.net/free-photo/attractive-pensive-man-is-waiting-his-turn-get-haircut-busy-barbershop_613910-21489.jpg",
              imageAlt: "man sitting in barber chair"
            },
            {
              quote: "Immer *perfekt gestylt*.",
              name: "Patrick M.",
              role: "Stammkunde",
              imageSrc: "https://img.b2bpic.net/free-photo/fashionable-portrait-bearded-male-purple-sunglasses-isolated-grey-vignette-background_613910-2979.jpg",
              imageAlt: "man with beard and sunglasses"
            }
          ]}
        />
      </div>

      <div id="metrics-odometer-columns" data-webild-section="MetricsOdometerColumns" data-webild-section-id="MetricsOdometerColumns-1" data-section="metrics-odometer-columns">
        <MetricsOdometerColumns
          title="Wann wir für Sie da sind"
          items={[
            {
              value: 75,
              suffix: "+",
              label: "Google Rezensionen"
            },
            {
              value: 6,
              suffix: "",
              label: "Tage die Woche offen"
            },
            {
              value: 10,
              suffix: "h",
              label: "Täglich Mo bis Fr"
            },
            {
              value: 100,
              suffix: "%",
              label: "Präzision & Schnitt"
            }
          ]}
          ariaLabel="Kennzahlen und Öffnungszeiten von One Place Coiffeur"
        />
      </div>

      <div id="cta-checker-flag-1" data-webild-section="CtaCheckerFlag" data-webild-section-id="CtaCheckerFlag-1" data-section="cta-checker-flag-1">
        <CtaCheckerFlag
          title="Bereit für Ihren neuen Haarschnitt in Orpund?"
          primaryCta={{
            text: "Jetzt anrufen",
            href: "tel:+41323551222"
          }}
          secondaryCta={{
            text: "Google Bewertung",
            href: "https://www.google.com/maps/search/?api=1&query=One+Place+Coiffeur+Orpund&query_place_id=ChIJg3rYuAwfjkcRRRtRfhWApn8"
          }}
        />
      </div>
    </>
  );
}
