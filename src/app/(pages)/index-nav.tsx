// src/app/(pages)/index-nav.tsx
"use client";

import Link from "next/link";

export default function IndexNav() {
    return (
        <nav className="flex gap-4 flex-wrap text-sm mb-6">
            <Link className="underline" href="/inventory">Inventory</Link>
            <Link className="underline" href="/parts">Parts</Link>
            <Link className="underline" href="/specials">Specials</Link>
            <Link className="underline" href="/finance">Finance</Link>
            <Link className="underline" href="/trade-in">Trade-In</Link>
            <Link className="underline" href="/service">Service</Link>
            <Link className="underline" href="/test-drive">Test Drive</Link>
            <Link className="underline" href="/contact">Contact</Link>
        </nav>
    );
}


