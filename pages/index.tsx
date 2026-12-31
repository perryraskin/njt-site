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
      src: "/screenshots/1.jpg",
      alt: "New York Penn Station departures with predicted tracks and favorite stations",
    },
    {
      src: "/screenshots/2.jpg",
      alt: "Rail Radar showing active NJ Transit trains across northern New Jersey",
    },
    {
      src: "/screenshots/3.jpg",
      alt: "A pinned Lake Hopatcong departure with its posted track above trains grouped by line",
    },
    {
      src: "/screenshots/4.jpg",
      alt: "What to expect for a Summit train, with historical delays and recent alerts",
    },
    {
      src: "/screenshots/5.jpg",
      alt: "Hoboken to Summit ticket prices via Newark Broad Street and Secaucus",
    },
    {
      src: "/screenshots/6.jpg",
      alt: "Favorite stations with New York Penn Station set to open at launch",
    },
    {
      src: "/screenshots/7.jpg",
      alt: "Summit route map with scheduled stops and notification buttons",
    },
    {
      src: "/screenshots/8.jpg",
      alt: "Adding an activated NJ Transit ticket to Apple Wallet",
    },
    {
      src: "/screenshots/9.jpg",
      alt: "An NJ Transit ticket suggestion on the iPhone Lock Screen",
    },
    {
      src: "/screenshots/10.jpg",
      alt: "An opened demo NJ Transit train ticket in Apple Wallet",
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
