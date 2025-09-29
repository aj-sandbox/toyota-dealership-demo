// src/app/(pages)/trade-in/page.tsx
"use client";

import { useEffect, useState } from "react";
import { trackGenerateLead, trackPageView, trackAscFormSubmissionTradeIn } from "@/lib/asc";

export default function TradeInPage() {
    const [vin, setVin] = useState("");
    const [mileage, setMileage] = useState("");

    useEffect(() => {
        trackPageView({ page_title: "Trade-In" });
    }, []);

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        trackGenerateLead({
            lead_type: "trade_in",
            form_name: "Trade-in appraisal",
            form_id: "trade-in-form",
            additional: { vin, mileage },
        });
        trackAscFormSubmissionTradeIn({
            form_name: "Trade-in appraisal",
            form_id: "trade-in-form",
            submission_status: "submitted",
            page_type: "trade",
            department: "sales",
            form_type: "appraisal",
            element_text: "Get Appraisal",
            comm_outcome: "submitted",
            additional: { vin, mileage },
        });
        alert("Trade-in request submitted");
    }

    return (
        <div className="max-w-2xl mx-auto p-6">
            <h1 className="text-2xl font-semibold mb-4">Trade-In Appraisal</h1>
            <form onSubmit={handleSubmit} id="trade-in-form" className="space-y-3">
                <input value={vin} onChange={(e) => setVin(e.target.value)} placeholder="Your vehicle VIN" className="border rounded px-3 py-2 w-full" required />
                <input value={mileage} onChange={(e) => setMileage(e.target.value)} placeholder="Mileage" className="border rounded px-3 py-2 w-full" required />
                <button className="bg-black text-white rounded px-4 py-2">Get Appraisal</button>
            </form>
        </div>
    );
}


