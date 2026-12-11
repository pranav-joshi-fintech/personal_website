import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import { DM_Sans, Lora } from "next/font/google";
import "./globals.css";
import site from "@/data/site.json";

const dmSans = DM_Sans({
    variable: "--font-dm-sans",
    subsets: ["latin"],
});

const lora = Lora({
    variable: "--font-lora",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: {
        default: `${site.name} | Portfolio`,
        template: `%s | ${site.name}`,
    },
    description: site.description,
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={`${dmSans.variable} ${lora.variable} h-full antialiased`}>
            <body
                className="min-h-full"
                style={{ fontFamily: "var(--font-dm-sans), sans-serif" }}
            >
                {/* Site header/footer live in app/(site)/layout.tsx; /sub pages get a blank canvas. */}
                {children}
                <Analytics />
            </body>
        </html>
    );
}
