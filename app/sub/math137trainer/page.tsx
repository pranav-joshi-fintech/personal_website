import type { Metadata, Viewport } from "next";
import TrainerLoader from "./_components/TrainerLoader";

// /sub/math137trainer: MATH 137 practice with an Apple Pencil notebook. See SUBPAGES.md.
// Questions: _lib/finals (182 written, hand-made) and _lib/mcq.ts (1000 generated MCQs).
// Progress and ink are saved in the browser's localStorage only.

// appleWebApp: "Add to Home Screen" on iPad opens the trainer full screen, without Safari's bars.
export const metadata: Metadata = {
    title: "MATH 137 Trainer",
    appleWebApp: { capable: true, title: "MATH 137", statusBarStyle: "default" },
};

// App-like on iPad: the page itself shouldn't pinch-zoom (the notebook zooms instead).
export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
};

export default function Page() {
    return <TrainerLoader />;
}
