import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import BackToTop from "../../components/BackToTop";
import { FlashDealsPage } from "../../components/FlashDeals";

export const metadata = { title: "Flash Sale" };

export default function FlashSalePage() {
  return (
    <>
      <Navbar />
      <FlashDealsPage />
      <Footer />
      <BackToTop />
    </>
  );
}
