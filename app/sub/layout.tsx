import type { Metadata } from "next";

// Shared shell for every hidden page under /sub. See SUBPAGES.md.
// - No portfolio header/footer: each sub page owns its whole look.
// - Kept out of search engines (noindex) and never linked from the main site.
// - /sub itself has no page, so visiting it redirects home like any unknown URL.
export const metadata: Metadata = {
    robots: { index: false, follow: false },
};

export default function SubLayout({ children }: { children: React.ReactNode }) {
    return children;
}
