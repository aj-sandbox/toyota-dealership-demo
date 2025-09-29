// src/app/(pages)/finance/page.tsx
"use client";

import { useEffect, useState } from "react";
import { trackGenerateLead, trackPageView, trackAscFormSubmissionFinance } from "@/lib/asc";

export default function FinancePage() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [income, setIncome] = useState("");

    useEffect(() => {
        trackPageView({ page_title: "Finance" });
    }, []);

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        trackGenerateLead({
            lead_type: "finance",
            form_name: "Finance application",
            form_id: "finance-form",
            additional: { name, email, income },
        });
        trackAscFormSubmissionFinance({
            form_name: "Finance application",
            form_id: "finance-form",
            submission_status: "submitted",
            page_type: "finance",
            department: "finance",
            form_type: "application",
            element_text: "Submit application",
            comm_outcome: "submitted",
            additional: { name, email, income },
        });
        alert("Finance request submitted");
    }

    return (
        <div className="max-w-2xl mx-auto p-6">
            <h1 className="text-2xl font-semibold mb-4">Finance Application</h1>
            <form onSubmit={handleSubmit} id="finance-form" className="space-y-3">
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="border rounded px-3 py-2 w-full" required />
                <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" type="email" className="border rounded px-3 py-2 w-full" required />
                <input value={income} onChange={(e) => setIncome(e.target.value)} placeholder="Monthly income" className="border rounded px-3 py-2 w-full" required />
                <button className="bg-black text-white rounded px-4 py-2">Submit</button>
            </form>
        </div>
    );
}


