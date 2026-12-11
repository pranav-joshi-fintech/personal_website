import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

// /sub/projects: projects that didn't make the main page. See SUBPAGES.md.
// Newest first. `image` paths live in public/sub/projects/.

export const metadata: Metadata = {
    title: "Other projects",
};

type Project = {
    title: string;
    year: string;
    description: string;
    url: string;
    tags: string[];
    image?: string;
    // "contain" shows the whole image (for wide diagrams); default crops to fill.
    fit?: "contain";
    badge?: string;
};

const projects: Project[] = [
    {
        title: "reel-pipeline",
        year: "2026",
        description:
            "Drop in a facecam clip, a screen recording and an instructions file; get back a captioned vertical reel with silences cut and audio mixed.",
        url: "https://github.com/pranav-joshi-fintech/reel-pipeline",
        tags: ["Python", "ffmpeg", "Whisper"],
        image: "/sub/projects/reel.gif",
    },
    {
        title: "Frenlin",
        year: "2026",
        description:
            "A voice-to-voice coding buddy for VS Code with opinions. It talks back, keeps your todo list, and calls you out for tab-hopping.",
        url: "https://github.com/pranav-joshi-fintech/frenlin",
        tags: ["TypeScript", "OpenAI API", "ElevenLabs"],
        image: "/sub/projects/frenlin.png",
        fit: "contain",
    },
    {
        title: "Inventory Optimization",
        year: "2026",
        description:
            "Wagner-Whitin dynamic program for production lot sizing. Beats produce-to-demand by about 23% on average across 999 random scenarios.",
        url: "https://github.com/pranav-joshi-fintech/Inventory-Optimization",
        tags: ["Python", "Dynamic Programming"],
        image: "/sub/projects/inventory.png",
    },
    {
        title: "Vision-Guided Robot",
        year: "2025",
        description:
            "Arduino car that follows a taped path from an ESP32-CAM feed, using OpenCV colour masks or a YOLOv8 segmentation model I trained, and stops for obstacles.",
        url: "https://github.com/pranav-joshi-fintech/ML-Driven-Autonomous-Vision-Guided-Robot",
        tags: ["Python", "YOLOv8", "OpenCV", "Arduino"],
        image: "/sub/projects/robot.jpg",
    },
    {
        title: "AutoDoc",
        year: "2024",
        description: "VS Code extension that writes comments and documentation for your code with AI.",
        url: "https://github.com/pranav-joshi-fintech/AutoDoc",
        tags: ["JavaScript", "VS Code"],
        image: "/sub/projects/autodoc.png",
        fit: "contain",
    },
    {
        title: "Collegato",
        year: "2024",
        description:
            "Client-server career guidance app for high school students, built with Yajat Mittal and pitched at FBLC 2024.",
        url: "https://github.com/pranav-joshi-fintech/Collegato_Project_PUBLIC",
        tags: ["Python"],
        image: "/sub/projects/collegato.jpg",
    },
    {
        title: "EZSchoolTracker",
        year: "2023",
        description:
            "Event attendance and rewards app that gets students to show up to school events.",
        url: "https://github.com/pranav-joshi-fintech/EZSchoolTracker_Project_PUBLIC",
        tags: ["Python"],
        image: "/sub/projects/ezschooltracker.jpg",
        badge: "4th in Canada, FBLA Nationals",
    },
];

// Invisible break points (soft hyphens) where a CamelCase name changes words, e.g.
// EZ|School|Tracker. The browser only shows a "-" there if the word has to wrap.
function softHyphenate(text: string) {
    return text.replace(/([a-z])([A-Z])|([A-Z])([A-Z][a-z])/g, "$1$3\u00AD$2$4");
}

function ProjectRow({ project }: { project: Project }) {
    return (
        <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex gap-4 sm:gap-5 py-5 border-b border-border hover:bg-tag-bg -mx-3 px-3 rounded-lg transition-colors"
            style={{ color: "inherit", textDecoration: "none" }} // override the global link style
        >
            <div className="relative shrink-0 self-start w-24 sm:w-40 aspect-video rounded-md overflow-hidden border border-border bg-tag-bg">
                {project.image ? (
                    <Image
                        src={project.image}
                        alt=""
                        fill
                        sizes="160px"
                        unoptimized={project.image.endsWith(".gif")}
                        className={project.fit === "contain" ? "object-contain bg-white p-1" : "object-cover object-top"}
                    />
                ) : (
                    <span
                        className="absolute inset-0 flex items-center justify-center text-2xl text-text-muted"
                        style={{ fontFamily: "var(--font-lora), serif" }}
                    >
                        {project.title[0]}
                    </span>
                )}
            </div>

            <div className="min-w-0 flex-1 hyphens-auto [overflow-wrap:anywhere]">
                <div className="flex items-baseline gap-2 flex-wrap">
                    <h2 className="font-semibold text-base group-hover:underline">{softHyphenate(project.title)}</h2>
                    <span className="text-xs text-text-muted tabular-nums">{project.year}</span>
                    {project.badge && (
                        <span className="text-xs px-2 py-0.5 rounded-md bg-yellow-100 text-yellow-900 border border-yellow-200">
                            {project.badge}
                        </span>
                    )}
                </div>
                <p className="text-sm text-text-muted leading-relaxed mt-1">{project.description}</p>
                <div className="flex gap-1.5 flex-wrap mt-2">
                    {project.tags.map((tag) => (
                        <span key={tag} className="text-xs px-2 py-0.5 rounded-md bg-bg border border-border">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </a>
    );
}

export default function OtherProjects() {
    return (
        <main className="min-h-screen max-w-3xl mx-auto px-6 py-14 md:py-20">
            <Link href="/" className="text-sm text-text-muted no-underline hover:underline">
                ← pranavjoshi.me
            </Link>
            <h1 className="text-3xl mt-6 mb-2" style={{ fontFamily: "var(--font-lora), serif" }}>
                Other projects
            </h1>
            <p className="text-text-muted mb-6">
                The ones that didn&apos;t make the main page. Some are old, some are small, all of them taught me something.
            </p>
            <div>
                {projects.map((project) => (
                    <ProjectRow key={project.title} project={project} />
                ))}
            </div>
        </main>
    );
}
