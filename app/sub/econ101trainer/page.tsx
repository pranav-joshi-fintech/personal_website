import type { Metadata } from "next";
import TrainerLoader from "./_components/TrainerLoader";

// /sub/econ101trainer: ECON 101 (intro microeconomics) multiple choice. See SUBPAGES.md.
// 400 questions: hand-written concepts (_lib/concepts-*.ts) and seeded numeric
// templates (_lib/generated.ts). Every wrong choice carries the pitfall behind it.
// Progress is saved in localStorage only.

export const metadata: Metadata = {
    title: "ECON 101 Trainer",
};

export default function Page() {
    return <TrainerLoader />;
}
