import { useState } from "react";
import { ExternalLink, PawPrint, type LucideIcon } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AdSlot from "@/components/AdSlot";
import Seo from "@/components/Seo";
import { breadcrumb } from "@/lib/seoSchemas";
import LightboxGallery from "@/components/LightboxGallery";

import rr1 from "@/assets/portfolio/re-retreats-wellness-website-design-1.jpg";
import rr2 from "@/assets/portfolio/re-retreats-wellness-website-design-2.jpg";
import rr3 from "@/assets/portfolio/re-retreats-wellness-website-design-3.jpg";
import kk1 from "@/assets/portfolio/kokopelli-restaurant-website-design-1.jpg";
import kk2 from "@/assets/portfolio/kokopelli-restaurant-website-design-2.jpg";
import kk3 from "@/assets/portfolio/kokopelli-restaurant-website-design-3.jpg";
import vs1 from "@/assets/portfolio/vibe-shift-creative-portfolio-website-1.jpg";
import vs2 from "@/assets/portfolio/vibe-shift-creative-portfolio-website-2.jpg";
import vs3 from "@/assets/portfolio/vibe-shift-creative-portfolio-website-3.jpg";
import ahearnLogo from "@/assets/portfolio/ahearn-recovery-rhode-island-brand-logo.jpg";
import pournographyLogo from "@/assets/portfolio/pournography-cocktail-brand-logo.gif";
import reRetreatsLogo from "@/assets/portfolio/re-retreats-wellness-brand-logo.svg";
import kokopelliLogo from "@/assets/portfolio/kokopelli-restaurant-brand-logo.png";
import vibeshiftToAethyx from "@/assets/portfolio/studio-rebrand-vibe-shift-to-aethyx.jpg";
import pfpCard from "@/assets/portfolio/passion-fur-pets-grooming-app-card.jpg";
import pfpCalendar from "@/assets/portfolio/passion-fur-pets-grooming-app-calendar.jpg";
import pfpCheckout from "@/assets/portfolio/passion-fur-pets-grooming-app-checkout.jpg";
import pfpPortal from "@/assets/portfolio/passion-fur-pets-grooming-app-portal.jpg";
import pfpEmails from "@/assets/portfolio/passion-fur-pets-grooming-app-emails.jpg";
import pfpMenu from "@/assets/portfolio/passion-fur-pets-grooming-app-menu.jpg";

type Project = {
  title: string;
  tagline: string;
  subtitle: string;
  description: string;
  url: string;
  /** Overrides the default "Visit Live Site" link text */
  linkLabel?: string;
  /** Logo or hero shown on the card */
  cardImage?: string;
  /** Fill the card with the card image (screenshot collages) instead of fitting a logo */
  cardImageCover?: boolean;
  /** Show screenshot thumbnails (with lightbox) inside the case study */
  showGallery?: boolean;
  /** Fallback icon when there is no card image or screenshot */
  icon?: LucideIcon;
  images: { src: string; alt: string }[];
};

const projects: Project[] = [
  {
    title: "Passion Fur Pets",
    tagline: "Custom App Development",
    subtitle: "Grooming Salon Management",
    description: "A custom salon management app for a two-location dog grooming business. Booking across both shops, client and pet profiles, a drag-and-drop calendar with Google Calendar sync, check-in and checkout, automatic pickup texts with the pet's name and price, and a P&L dashboard with receipt uploads — built around how the salon actually runs.",
    url: "https://passionfurpetsri.com",
    linkLabel: "Visit Business Website",
    cardImage: pfpCard,
    cardImageCover: true,
    showGallery: true,
    icon: PawPrint,
    images: [
      { src: pfpCalendar, alt: "Drag-and-drop grooming calendar showing both salon locations" },
      { src: pfpCheckout, alt: "Per-location checkout with open checks and cash drawer" },
      { src: pfpPortal, alt: "Client portal where pet parents request appointments" },
      { src: pfpEmails, alt: "Automatic email settings for confirmations, reminders and rebooking" },
      { src: pfpMenu, alt: "Staff menu for scheduling, payroll, tips and expenses" },
    ],
  },
  {
    title: "PourNoGravy",
    tagline: "Launched • E-commerce",
    subtitle: "Bartender-Themed Apparel",
    description: "A custom e-commerce storefront for bartender-inspired apparel, built with React and Supabase and integrated with Stripe checkout and Resend email.",
    url: "https://pournogravy.com",
    cardImage: pournographyLogo,
    images: [],
  },
  {
    title: "Rē Retreats",
    tagline: "rēset • rēstore • rēimagine",
    subtitle: "Where Women Come Home to Themselves",
    description: "Women's Wellness Retreats in the Mountains of Southern Vermont. A serene, nature-inspired brand & web presence designed to reflect the transformative retreat experience.",
    url: "https://re-retreats.com",
    cardImage: reRetreatsLogo,
    images: [
      { src: rr1, alt: "Rē Retreats homepage" },
      { src: rr2, alt: "Rē Retreats retreat details" },
      { src: rr3, alt: "Rē Retreats experience" },
    ],
  },
  {
    title: "Kokopelli Kabin",
    tagline: "Modern Mountain Retreat",
    subtitle: "Luxury Cabin Rental",
    description: "A premium booking-ready website for a luxury cabin rental experience. Clean photography-driven design with seamless reservation integration.",
    url: "https://kokopellikabin.com",
    cardImage: kokopelliLogo,
    images: [
      { src: kk1, alt: "Kokopelli Kabin homepage" },
      { src: kk2, alt: "Kokopelli Kabin interiors" },
      { src: kk3, alt: "Kokopelli Kabin booking" },
    ],
  },
  {
    title: "Vibe Shift Studio → Aethyx",
    tagline: "Brand Evolution",
    subtitle: "From Calm to Bold",
    description: "My own rebrand story. Vibe Shift Studio evolved into Aethyx — a bolder, more unapologetic creative identity. Same vision, sharper execution.",
    url: "https://vibe-shift.com",
    cardImage: vibeshiftToAethyx,
    images: [
      { src: vs1, alt: "Vibe Shift Studio original" },
      { src: vs2, alt: "Brand transition" },
      { src: vs3, alt: "Aethyx rebrand" },
    ],
  },
];

const Portfolio = () => {
  const [activeProject, setActiveProject] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-transparent text-foreground">
      <Seo
        title="Portfolio — Aethyx Web Design Case Studies"
        description="Selected work from Aethyx — custom business apps, wellness retreat brands, hospitality websites, and full brand evolutions. Real projects with real results."
        path="/portfolio"
        jsonLd={breadcrumb([
          { name: "Home", path: "/" },
          { name: "Portfolio", path: "/portfolio" },
        ])}
      />
      <Navbar />

      <div className="pt-28 pb-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="font-display text-4xl md:text-6xl text-center mb-4">Portfolio</h1>
          <p className="text-center text-muted-foreground text-lg mb-20 max-w-2xl mx-auto">
            Real projects. Real results. Every project built with intention.
          </p>

          {/* Project Cards Grid — 3-up on desktop, centered when fewer than 3 fill the row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
            {projects.map((project, i) => (
              <div key={project.title} className="glass-card overflow-hidden group w-full max-w-md">
                <div className={`aspect-video overflow-hidden bg-gradient-to-br from-primary/10 via-background to-background flex items-center justify-center ${project.cardImageCover ? "" : "p-6"}`}>
                  {project.cardImage || project.images[0] ? (
                    <img
                      src={project.cardImage || project.images[0].src}
                      alt={project.cardImage ? `${project.title} logo` : project.images[0].alt}
                      className={
                        project.cardImage && !project.cardImageCover
                          ? "max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500"
                          : "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      }
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-3 text-primary group-hover:scale-105 transition-transform duration-500">
                      {project.icon && <project.icon className="h-12 w-12" aria-hidden="true" />}
                      <span className="font-display text-xl text-center">{project.title}</span>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <p className="text-primary text-xs tracking-widest uppercase mb-1">{project.tagline}</p>
                  <h3 className="font-display text-2xl mb-2">{project.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{project.subtitle}</p>
                  <button
                    onClick={() => setActiveProject(activeProject === i ? null : i)}
                    className="text-primary text-sm uppercase tracking-widest hover:text-primary/80 transition-colors"
                  >
                    View Case Study →
                  </button>
                </div>
                {activeProject === i && (
                  <div className="px-6 pb-6 space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
                    <p className="text-muted-foreground text-sm leading-relaxed">{project.description}</p>
                    <a href={project.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary text-sm hover:text-primary/80 transition-colors">
                      {project.showGallery && <LightboxGallery images={project.images} />}
                      <ExternalLink className="h-3.5 w-3.5" /> {project.linkLabel ?? "Visit Live Site"}
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Launching Soon Section */}
          <div className="mt-20">
            <div className="text-center mb-10">
              <p className="text-primary text-xs tracking-[0.3em] uppercase mb-2">In the Studio</p>
              <h2 className="font-display text-3xl md:text-4xl">Launching Soon</h2>
            </div>
            <div className="grid grid-cols-1 gap-8 max-w-xl mx-auto">
              {[
                { title: "Ahearn Recovery", url: "https://ahearnrecovery.com", logo: ahearnLogo, alt: "Ahearn Recovery logo" },
              ].map((item) => (
                <div key={item.title} className="glass-card overflow-hidden group relative">
                  <div className="aspect-video overflow-hidden bg-black flex items-center justify-center">
                    <img
                      src={item.logo}
                      alt={item.alt}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 flex items-center justify-between flex-wrap gap-3">
                    <div>
                      <h3 className="font-display text-2xl mb-1">{item.title}</h3>
                      <p className="text-muted-foreground text-sm">{item.url.replace("https://", "")}</p>
                    </div>
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs uppercase tracking-widest">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                      Launching Soon
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <AdSlot />

      <Footer />
    </div>
  );
};

export default Portfolio;
