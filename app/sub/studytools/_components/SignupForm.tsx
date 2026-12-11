"use client";

import { useState } from "react";

// Front-end only: nothing is sent or stored anywhere.
export default function SignupForm() {
    const [done, setDone] = useState(false);

    if (done) return <p className="text-sm font-medium">Thanks!</p>;

    return (
        <form
            className="flex flex-col sm:flex-row gap-2"
            onSubmit={(e) => {
                e.preventDefault();
                setDone(true);
            }}
        >
            <input
                type="email"
                required
                placeholder="you@example.com"
                aria-label="Email address"
                className="w-full sm:flex-1 h-10 px-3 rounded-lg border border-border bg-bg text-sm outline-none focus:border-text-muted"
            />
            <button type="submit" className="h-10 px-4 rounded-lg bg-text text-bg text-sm font-medium hover:opacity-90">
                Sign up
            </button>
        </form>
    );
}
