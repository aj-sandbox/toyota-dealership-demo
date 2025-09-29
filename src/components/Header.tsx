// src/components/Header.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { trackAscPageview } from "@/lib/asc";

export default function Header() {
    const pathname = usePathname();

    useEffect(() => {
        // Emit ASC pageview with a basic page_type mapping by route
        const map: Record<string, string> = {
            "/": "home",
            "/inventory": "itemlist",
            "/specials": "specials",
            "/finance": "finance",
            "/trade-in": "trade",
            "/service": "service",
            "/test-drive": "contact",
            "/contact": "contact",
            "/parts": "parts",
        };
        const base = Object.keys(map).find((k) => pathname === k) ||
            (pathname?.startsWith("/inventory/") ? "/inventory" : "/");
        trackAscPageview({ page_type: map[base] });
    }, [pathname]);

    return (
        <header className="border-b">
            <div className="max-w-6xl mx-auto px-6 py-3 flex items-center gap-6 text-sm">
                <Link href="/" className="font-semibold">Toyota Dealership</Link>
                <nav className="flex gap-4">
                    <Link href="/inventory">Inventory</Link>
                    <Link href="/specials">Specials</Link>
                    <Link href="/finance">Finance</Link>
                    <Link href="/trade-in">Trade-In</Link>
                    <Link href="/service">Service</Link>
                    <Link href="/test-drive">Test Drive</Link>
                    <Link href="/parts">Parts</Link>
                    <Link href="/contact">Contact</Link>
                </nav>
            </div>
        </header>
    );
}


