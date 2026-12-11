import SiteHeader from "@/app/components/SiteHeader";
import Footer from "@/app/components/Footer";
import UltraFooter from "@/app/components/UltraFooter";
import ScrollToTop from "@/app/components/ScrollToTop";

// The portfolio's header and footer. Moved here from app/layout.tsx so that
// pages under /sub (see SUBPAGES.md) don't inherit them.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <ScrollToTop />
            <SiteHeader />
            <div className="max-w-5xl mx-auto px-6 md:px-12 py-6 md:py-8">
                {children}
            </div>
            <Footer />
            <UltraFooter />
        </>
    );
}
