import type { Metadata } from "next";

// Starter for a new hidden page. The leading underscore keeps this folder out
// of routing, so /sub/_template does not exist. To use it:
//   copy app/sub/_template  ->  app/sub/<slug>   (slug = lowercase-with-dashes)
// then replace the title and contents. Full guide: SUBPAGES.md.

export const metadata: Metadata = {
    title: "Sub page title", // shows as "Sub page title | Pranav Joshi" in the tab
    // Do not set `robots` here: it would override the noindex in app/sub/layout.tsx.
};

export default function SubPage() {
    return (
        <main className="min-h-screen max-w-3xl mx-auto px-6 py-16">
            <h1 className="text-3xl font-semibold mb-4">Sub page title</h1>
            <p className="text-text-muted">Replace this with the project.</p>
        </main>
    );
}
