import type { Metadata, Viewport } from "next";
import TrainerLoader from "./_components/TrainerLoader";

// /sub/math135trainer: MATH 135 proof practice with an Apple Pencil notebook. See SUBPAGES.md.
// Questions: _lib/finals (110 proofs, each with key idea, full proof and marker's notes)
// and _lib/mcq.ts (edge-case multiple choice). Copied from /sub/math137trainer.
// Progress and ink are saved in the browser's localStorage only.

// appleWebApp: "Add to Home Screen" on iPad opens the trainer full screen, without Safari's bars.
export const metadata: Metadata = {
    title: "MATH 135 Trainer",
    appleWebApp: { capable: true, title: "MATH 135", statusBarStyle: "default" },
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
