import { Outlet } from "react-router-dom";
import NavbarYellowTile from "@/components/navbars/NavbarYellowTile";
import FooterColumnLines from "@/components/sections/footer/FooterColumnLines";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="yellow" data-card="plain" data-pattern="columns">
      <header data-webild-section="Header">
        <NavbarYellowTile
          brand="One Place Coiffeur"
          navItems={[
            {
              name: "Start",
              href: "#home"
            },
            {
              name: "Über uns",
              href: "#statement-highlight-quote-1"
            },
            {
              name: "Preise",
              href: "#services"
            },
            {
              name: "Galerie",
              href: "#gallery"
            },
            {
              name: "Kontakt",
              href: "#cta-checker-flag-1"
            }
          ]}
          cta={{
            text: "Termin vereinbaren »",
            href: "#cta-checker-flag-1"
          }}
          socials={[
            {
              text: "Instagram",
              href: "https://www.instagram.com/coiffeurorpund/"
            },
            {
              text: "TikTok",
              href: "https://www.tiktok.com/@dlovanabdi3"
            }
          ]}
          logoSrc="https://storage.googleapis.com/webild/users/user_3NiRoj4b7LOjJnEo353ZcY9v4xS/site/558d257b-701f-46a3-8864-c47a1f2337ba.webp"
        />
      </header>
      <main className="flex-grow" data-button="yellow" data-card="plain" data-pattern="columns">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterColumnLines
          brand="One Place Coiffeur"
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Startseite",
                  href: "#home"
                },
                {
                  text: "Über uns",
                  href: "#statement-highlight-quote-1"
                },
                {
                  text: "Preise & Angebote",
                  href: "#services"
                },
                {
                  text: "Galerie",
                  href: "#gallery"
                }
              ]
            },
            {
              title: "Social Media",
              links: [
                {
                  text: "Instagram",
                  href: "https://www.instagram.com/coiffeurorpund/"
                },
                {
                  text: "TikTok",
                  href: "https://www.tiktok.com/@dlovanabdi3"
                }
              ]
            },
            {
              title: "Kontakt",
              links: [
                {
                  text: "info@scandeal.ch",
                  href: "mailto:info@scandeal.ch"
                },
                {
                  text: "+41 32 355 12 22",
                  href: "tel:+41323551222"
                }
              ]
            }
          ]}
          credit={{
            text: "© 2026 One Place Coiffeur",
            href: "#home"
          }}
          legalLinks={[
            {
              text: "Impressum & Datenschutz",
              href: "#"
            }
          ]}
          logoSrc="https://storage.googleapis.com/webild/users/user_3NiRoj4b7LOjJnEo353ZcY9v4xS/site/558d257b-701f-46a3-8864-c47a1f2337ba.webp"
        />
      </footer>
    </div>
  );
}
