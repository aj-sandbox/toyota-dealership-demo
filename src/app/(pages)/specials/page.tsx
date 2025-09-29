// src/app/(pages)/specials/page.tsx
"use client";

import { useEffect } from "react";
import { trackGenerateLead, trackPageView, trackAscFormSubmission } from "@/lib/asc";

export default function SpecialsPage() {
    useEffect(() => {
        trackPageView({ page_title: "Specials" });
    }, []);

    function claimOffer(id: string) {
        trackGenerateLead({ lead_type: "special_offer", form_name: "Special offer", form_id: `offer-${id}` });
        trackAscFormSubmission({
            form_name: "Special offer",
            form_id: `offer-${id}`,
            form_category: "sales",
            submission_status: "submitted",
            page_type: "specials",
            department: "sales",
            form_type: "offer_claim",
            element_text: "Claim",
            comm_outcome: "submitted",
        });
        alert("Offer claimed");
    }

    return (
        <div className="max-w-4xl mx-auto p-6">
            <h1 className="text-2xl font-semibold mb-4">Current Specials</h1>
            <ul className="space-y-4">
                {[
                    { id: "apr", title: "1.9% APR for 36 months on select models" },
                    { id: "cash", title: "$750 Customer Cash on 2024 Camry" },
                ].map((o) => (
                    <li key={o.id} className="border rounded p-4 flex items-center justify-between">
                        <span>{o.title}</span>
                        <button onClick={() => claimOffer(o.id)} className="bg-black text-white rounded px-4 py-2">Claim</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}


