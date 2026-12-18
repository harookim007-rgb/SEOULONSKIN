import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import BeautyConsultation from "@/components/BeautyConsultation";
import { STORE_NAME } from "@/lib/shop";

// "Make Your Routine" as its own page (menu item with link "__routine__" and the side tab),
// so opening it from any page is an ordinary page change instead of a pop-up over the home page.
const Routine = () => (
  <div className="min-h-dvh">
    <SEO
      title={`Make Your Routine — Skin & Hair Match | ${STORE_NAME}`}
      description="Answer a few questions about your skin or hair and get K-Beauty products matched to you, in the right routine order."
      path="/routine"
    />
    <Navigation />
    <BeautyConsultation mode="section" />
    <Footer />
  </div>
);

export default Routine;
