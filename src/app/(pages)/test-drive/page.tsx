// src/app/(pages)/test-drive/page.tsx
"use client";

import { useEffect, useState } from "react";
import { trackGenerateLead, trackPageView, trackAscFormSubmissionTestDrive } from "@/lib/asc";

export default function TestDrivePage() {
    const [name, setName] = useState("");
    const [vehicle, setVehicle] = useState("");
    const [date, setDate] = useState("");

    useEffect(() => {
        trackPageView({ page_title: "Test Drive" });
    }, []);

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        trackGenerateLead({
            lead_type: "test_drive",
            form_name: "Test drive",
            form_id: "test-drive-form",
            additional: { name, vehicle, date },
        });
        trackAscFormSubmissionTestDrive({
            form_name: "Test drive",
            form_id: "test-drive-form",
            submission_status: "submitted",
            page_type: "contact",
            department: "sales",
            form_type: "appointment",
            element_text: "Schedule",
            comm_outcome: "submitted",
            additional: { name, vehicle, date },
        });
        alert("Test drive scheduled");
    }

    return (
        <div className="max-w-2xl mx-auto p-6">
            <h1 className="text-2xl font-semibold mb-4">Schedule a Test Drive</h1>
            <form onSubmit={handleSubmit} id="test-drive-form" className="space-y-3">
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" className="border rounded px-3 py-2 w-full" required />
                <input value={vehicle} onChange={(e) => setVehicle(e.target.value)} placeholder="Vehicle of interest" className="border rounded px-3 py-2 w-full" required />
                <input value={date} onChange={(e) => setDate(e.target.value)} placeholder="Preferred date" className="border rounded px-3 py-2 w-full" required />
                <button className="bg-black text-white rounded px-4 py-2">Schedule</button>
            </form>
        </div>
    );
}


