"use client"

import Link from "next/link";
import { useEffect } from "react";
import { trackPageView } from "@/lib/asc";
import IndexNav from "./(pages)/index-nav";

export default function Home() {
  useEffect(() => {
    trackPageView({ page_title: "Home" });
  }, []);

  return (
    <div className="max-w-5xl mx-auto p-8">
      <h1 className="text-3xl font-semibold mb-2">Toyota Dealership</h1>
      <p className="text-gray-600 mb-6">Explore inventory, specials, and services.</p>
      <IndexNav />
      <div className="grid md:grid-cols-3 gap-6">
        <Link className="border rounded p-6 hover:bg-gray-50" href="/inventory">Browse Inventory</Link>
        <Link className="border rounded p-6 hover:bg-gray-50" href="/specials">View Specials</Link>
        <Link className="border rounded p-6 hover:bg-gray-50" href="/service">Book Service</Link>
      </div>
    </div>
  );
}
