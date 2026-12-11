"use client";

import dynamic from "next/dynamic";

// The trainer reads progress from localStorage on startup, so it only renders in the browser.
const Trainer = dynamic(() => import("./Trainer"), {
    ssr: false,
    loading: () => <div className="h-dvh grid place-items-center bg-[#f2f2f7] text-[#8e8e93] text-sm">Loading…</div>,
});

export default function TrainerLoader() {
    return <Trainer />;
}
