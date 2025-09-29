// src/app/(pages)/parts/page.tsx
"use client";

import { useEffect, useState } from "react";
import { trackAscFormSubmissionParts, trackPageView } from "@/lib/asc";

export default function PartsPage() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [part, setPart] = useState("");

    useEffect(() => {
        trackPageView({ page_title: "Parts" });
    }, []);

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        trackAscFormSubmissionParts({
            form_name: "Parts request",
            form_id: "parts-form",
            submission_status: "submitted",
            page_type: "parts",
            department: "parts",
            form_type: "order",
            element_text: "Submit",
            comm_outcome: "submitted",
            additional: { name, email, part },
        });
        alert("Parts request submitted");
    }

    return (
        <div className="max-w-2xl mx-auto p-6">
            <h1 className="text-2xl font-semibold mb-4">Order Parts</h1>
            <form onSubmit={handleSubmit} id="parts-form" className="space-y-3">
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" className="border rounded px-3 py-2 w-full" required />
                <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" type="email" className="border rounded px-3 py-2 w-full" required />
                <input value={part} onChange={(e) => setPart(e.target.value)} placeholder="Part needed" className="border rounded px-3 py-2 w-full" required />
                <button className="bg-black text-white rounded px-4 py-2">Submit</button>
            </form>
        </div>
    );
}


