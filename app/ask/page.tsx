import type { Metadata } from "next";
import AtlasChat from "../components/AtlasChat";
import BackToTop from "../components/BackToTop";
import Footer from "../components/Footer";
import NavBar from "../components/NavBar";

const askTitle = "Ask Atlas | Roy Ho";
const askDescription =
  "Ask an AI assistant about Roy Ho's background, projects, and experience.";

export const metadata: Metadata = {
  title: askTitle,
  description: askDescription,
  alternates: {
    canonical: "/ask",
  },
  openGraph: {
    title: askTitle,
    description: askDescription,
    url: "/ask",
    siteName: "Roy Ho",
    type: "website",
    images: [
      {
        url: "/roy-ho-headshot-square.jpg",
        width: 728,
        height: 728,
        alt: "Roy Ho",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: askTitle,
    description: askDescription,
    images: ["/roy-ho-headshot-square.jpg"],
  },
};

export default function AskPage() {
  return (
    <>
      <NavBar />

      <main>
        <section
          className="border-t border-sky-200/80 bg-white dark:border-slate-800 dark:bg-slate-950"
          aria-labelledby="ask-heading"
        >
          <div className="mx-auto max-w-[900px] px-6 py-12 text-center md:px-8 md:py-16">
            <h1
              id="ask-heading"
              className="mx-auto w-max max-w-full cursor-default text-2xl font-semibold tracking-tight text-sky-950 transition-[font-weight] duration-300 ease-out hover:font-bold md:text-3xl dark:text-sky-100"
            >
              Ask Atlas
            </h1>
            <AtlasChat />
          </div>
        </section>
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}
