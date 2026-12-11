"use client";

import katex from "katex";
import { useMemo } from "react";

const escapeHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function math(tex: string, displayMode: boolean) {
    return katex.renderToString(tex, { displayMode, throwOnError: false });
}

/** Text with $inline$ and $$display$$ math; newlines become line breaks. */
export function textToHtml(src: string): string {
    let out = "";
    let last = 0;
    for (const m of src.matchAll(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g)) {
        out += escapeHtml(src.slice(last, m.index)).replace(/\n/g, "<br/>");
        out += m[1] !== undefined ? math(m[1], true) : math(m[2], false);
        last = m.index! + m[0].length;
    }
    return out + escapeHtml(src.slice(last)).replace(/\n/g, "<br/>");
}

export function Tex({ src, className }: { src: string; className?: string }) {
    const html = useMemo(() => textToHtml(src), [src]);
    return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

/** A string that is entirely TeX (used for multiple-choice options). */
export function TexMath({ tex, className }: { tex: string; className?: string }) {
    const html = useMemo(() => math(tex, false), [tex]);
    return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
