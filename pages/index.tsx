import type { Screenshot } from "../types/screenshots";
import Head from "next/head";
import { Hero } from "../components/Hero";
import { Screenshots } from "../components/screenshots/Screenshots";
import { Description } from "../components/Description";
import { FeatureOverview } from "../components/FeatureOverview";
import { Footer } from "../components/Footer";

const title = "ViaNJ: NJ Transit Trains & Tickets | Official App";
const socialImage = "https://www.vianj.app/og.png";
const socialImageAlt =
  "ViaNJ app icon and wordmark. Your train. Your ticket. One app. Download on the App Store at www.vianj.app.";
const description =
  "See live NJ Transit rail departures, track predictions, service alerts, tickets, checkout, recovery, and Apple Wallet tools in ViaNJ for iPhone.";

export default function LandingPage() {
  const screenshots: Screenshot[] = [
    {
      src: "/screenshots/01-departures.webp",
      title: "Departures",
      alt: "New York Penn Station departures with favorite stations, service alerts, live delays and track predictions",
    },
    {
      src: "/screenshots/02-outlook.webp",
      title: "Outlook",
      alt: "Train 3823 outlook with past delays, recent alerts and a summary of what to expect",
    },
    {
      src: "/screenshots/03-follow.webp",
      title: "Follow a train",
      alt: "A pinned Trenton Transit Center departure with Track 12 and the arrival time at Newark Penn",
    },
    {
      src: "/screenshots/04-buy.webp",
      title: "Buy tickets",
      alt: "Ticket purchase from New York Penn to Newark Penn with passenger type, activation options and total fare",
    },
    {
      src: "/screenshots/05-my-tickets.webp",
      title: "My Tickets",
      alt: "An NJ Transit ticket in My Tickets with its expiration date, offline preparation and receipt recovery options",
    },
    {
      src: "/screenshots/06-lockscreen.webp",
      title: "Lock Screen Live Activity",
      alt: "iPhone Lock Screen Live Activity showing the countdown for train 3823, Track 12 and arrival at Newark Penn",
    },
    {
      src: "/screenshots/07-wallet.webp",
      title: "Apple Wallet pass",
      alt: "An open Apple Wallet demo pass from Secaucus Junction to New York Penn Station with a sample QR code marked DEMO-NOT-VALID",
    },
    {
      src: "/screenshots/08-radar.webp",
      title: "Rail Radar",
      alt: "Rail Radar map of live NJ Transit trains with a delay filter and details for train 3823",
    },
    {
      src: "/screenshots/09-journey.webp",
      title: "Journey",
      alt: "Train 3823 journey map with the current location, upcoming stops and arrival reminders",
    },
    {
      src: "/screenshots/10-history.webp",
      title: "Ticket History",
      alt: "Ticket History showing used and expired tickets with past fares and validity dates",
    },
  ];

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href="https://www.vianj.app/" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.vianj.app/" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={socialImage} />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="1280" />
        <meta property="og:image:height" content="672" />
        <meta property="og:image:alt" content={socialImageAlt} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={socialImage} />
        <meta name="twitter:image:alt" content={socialImageAlt} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "MobileApplication",
              name: "ViaNJ: Trains & Tickets",
              operatingSystem: "iOS",
              applicationCategory: "TravelApplication",
              url: "https://www.vianj.app/",
              downloadUrl:
                "https://apps.apple.com/us/app/vianj-trains-tickets/id6754224152",
              description,
            }),
          }}
        />
      </Head>
      <div className="flex min-h-screen flex-col relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute inset-0 bg-[#f8faff]"></div>
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <div className="absolute top-[10%] left-[5%] w-[40%] h-[40%] rounded-full bg-navy-50 blur-[100px] animate-float-slow"></div>
            <div className="absolute bottom-[20%] right-[10%] w-[30%] h-[30%] rounded-full bg-navy-100 blur-[80px] animate-float-medium"></div>
            <div className="absolute top-[60%] left-[30%] w-[25%] h-[25%] rounded-full bg-navy-200 blur-[60px] animate-float-fast"></div>
          </div>
        </div>

        <main className="flex-1 relative z-10">
          <Hero />
          <FeatureOverview />
          <Screenshots screenshots={screenshots} />
          <Description />
        </main>

        <Footer />
      </div>
    </>
  );
}
