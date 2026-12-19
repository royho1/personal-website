import type { Metadata } from "next";
import BackToTop from "../components/BackToTop";
import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import ResumeSection from "../components/ResumeSection";

const resumeTitle = "Resume | Roy Ho";
const resumeDescription =
  "View or download Roy Ho's resume as a PDF - experience, education, and skills.";

export const metadata: Metadata = {
  title: resumeTitle,
  description: resumeDescription,
  alternates: {
    canonical: "/resume",
  },
  openGraph: {
    title: resumeTitle,
    description: resumeDescription,
    url: "/resume",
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
    title: resumeTitle,
    description: resumeDescription,
    images: ["/roy-ho-headshot-square.jpg"],
  },
};

export default function ResumePage() {
  return (
    <>
      <NavBar />

      <main>
        <ResumeSection titleElement="h1" />
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}
