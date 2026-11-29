import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

// Public website only: the existing CedarCare navbar and footer.
export default function SiteLayout({ children }) {
  return (
    <>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
