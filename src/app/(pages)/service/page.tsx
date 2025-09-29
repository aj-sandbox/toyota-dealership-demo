// src/app/(pages)/service/page.tsx
"use client";

import { useEffect, useState } from "react";
import { trackGenerateLead, trackPageView, trackAscFormSubmissionService } from "@/lib/asc";

export default function ServicePage() {
    const [name, setName] = useState("");
    const [vehicle, setVehicle] = useState("");
    const [date, setDate] = useState("");

    useEffect(() => {
        trackPageView({ page_title: "Service" });
    }, []);

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        trackGenerateLead({
            lead_type: "service",
            form_name: "Service appointment",
            form_id: "service-form",
            additional: { name, vehicle, date },
        });
        trackAscFormSubmissionService({
            form_name: "Service appointment",
            form_id: "service-form",
            submission_status: "submitted",
            page_type: "service",
            department: "service",
            form_type: "appointment",
            element_text: "Schedule",
            comm_outcome: "submitted",
            additional: { name, vehicle, date },
        });
        alert("Service request submitted");
    }

    return (
        <div className="max-w-2xl mx-auto p-6">
            <h1 className="text-2xl font-semibold mb-4">Service Appointment</h1>
            <form onSubmit={handleSubmit} id="service-form" className="space-y-3">
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" className="border rounded px-3 py-2 w-full" required />
                <input value={vehicle} onChange={(e) => setVehicle(e.target.value)} placeholder="Vehicle (e.g., 2020 Toyota Camry)" className="border rounded px-3 py-2 w-full" required />
                <input value={date} onChange={(e) => setDate(e.target.value)} placeholder="Preferred date" className="border rounded px-3 py-2 w-full" required />
                <button className="bg-black text-white rounded px-4 py-2">Schedule</button>
            </form>
        </div>
    );
}


