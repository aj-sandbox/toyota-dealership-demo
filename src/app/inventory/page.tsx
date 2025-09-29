// src/app/inventory/page.tsx
"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { vehicles as allVehicles } from "@/data/vehicles";
import { trackPageView, trackSearchInventory, trackSelectItem, trackViewItemList } from "@/lib/asc";

export default function InventoryPage() {
    const [query, setQuery] = useState("");
    const [condition, setCondition] = useState<string | undefined>(undefined);

    const vehicles = useMemo(() => {
        const q = query.trim().toLowerCase();
        return allVehicles.filter((v) => {
            const matchesText =
                !q || `${v.year} ${v.make} ${v.model} ${v.trim ?? ""}`.toLowerCase().includes(q);
            const matchesCondition = !condition || v.vehicle_condition === condition;
            return matchesText && matchesCondition;
        });
    }, [query, condition]);

    useEffect(() => {
        trackPageView({ page_title: "Inventory" });
        trackViewItemList({ list_name: "Inventory", vehicles });
    }, []);

    useEffect(() => {
        // Track searches and filters
        trackSearchInventory({ search_term: query || undefined, filters: { condition } });
        trackViewItemList({ list_name: "Inventory", vehicles, filters: { condition }, search_term: query || undefined });
    }, [query, condition, vehicles]);

    return (
        <div className="max-w-6xl mx-auto p-6">
            <h1 className="text-2xl font-semibold mb-4">Inventory</h1>
            <div className="flex gap-3 mb-6">
                <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search make, model, trim"
                    className="border rounded px-3 py-2 w-full"
                />
                <select
                    value={condition ?? ""}
                    onChange={(e) => setCondition(e.target.value || undefined)}
                    className="border rounded px-3 py-2"
                >
                    <option value="">All</option>
                    <option value="new">New</option>
                    <option value="used">Used</option>
                    <option value="certified">Certified</option>
                </select>
            </div>

            <ul className="grid md:grid-cols-3 gap-6">
                {vehicles.map((v, idx) => (
                    <li key={v.vin} className="border rounded p-4">
                        <div className="text-sm text-gray-600 mb-1">{v.vehicle_condition?.toUpperCase()}</div>
                        <div className="font-medium">{v.year} {v.make} {v.model} {v.trim}</div>
                        <div className="text-gray-700 mb-2">VIN: {v.vin}</div>
                        <div className="font-semibold mb-3">${v.price?.toLocaleString()}</div>
                        <Link
                            href={`/inventory/${v.vin}`}
                            onClick={() => trackSelectItem({ list_name: "Inventory", vehicle: v, index: idx })}
                            className="inline-block bg-black text-white rounded px-4 py-2"
                        >
                            View Details
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}


