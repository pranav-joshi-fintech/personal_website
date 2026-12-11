import type { Metadata } from "next";
import Link from "next/link";
import SignupForm from "./_components/SignupForm";

// /sub/studytools: a hub for study tools. See SUBPAGES.md.

export const metadata: Metadata = {
    title: "Study tools",
};

const tools = [
    {
        title: "MATH 137 Trainer",
        description:
            "Practice notebook for UW MATH 137. Write with an Apple Pencil, then check full worked solutions. 182 exam-style written questions and 1000 multiple-choice, with a timer and smart review.",
        href: "/sub/math137trainer",
        tags: ["iPad + Apple Pencil", "Calculus 1"],
    },
];

export default function StudyToolsPage() {
    return (
        <main className="min-h-screen max-w-3xl mx-auto px-6 py-14 md:py-20">
            <h1 className="text-3xl mb-2" style={{ fontFamily: "var(--font-lora), serif" }}>
                Study tools
            </h1>
            <p className="text-text-muted mb-6">Free tools I made for studying.</p>

            <div className="border-t border-border">
                {tools.map((tool) => (
                    <Link
                        key={tool.href}
                        href={tool.href}
                        className="group block py-5 border-b border-border hover:bg-tag-bg -mx-3 px-3 rounded-lg transition-colors no-underline"
                    >
                        <div className="flex items-baseline justify-between gap-3">
                            <h2 className="font-semibold text-base group-hover:underline">{tool.title}</h2>
                            <span className="text-sm text-text-muted">Open →</span>
                        </div>
                        <p className="text-sm text-text-muted leading-relaxed mt-1">{tool.description}</p>
                        <div className="flex gap-1.5 flex-wrap mt-2">
                            {tool.tags.map((tag) => (
                                <span key={tag} className="text-xs px-2 py-0.5 rounded-md bg-bg border border-border">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </Link>
                ))}
            </div>

            <section className="mt-12 rounded-xl border border-border p-5 sm:p-6">
                <h2 className="font-semibold text-base">More coming</h2>
                <p className="text-sm text-text-muted mt-1 mb-4">
                    Fill this out to be signed up to get updated on more study tools by Pranav Joshi.
                </p>
                <SignupForm />
            </section>
        </main>
    );
}
