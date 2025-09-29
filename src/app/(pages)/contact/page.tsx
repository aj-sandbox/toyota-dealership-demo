// src/app/(pages)/contact/page.tsx
"use client";

import { useEffect, useState } from "react";
import { trackGenerateLead, trackPageView, trackAscFormSubmissionContact } from "@/lib/asc";

export default function ContactPage() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    useEffect(() => {
        trackPageView({ page_title: "Contact" });
    }, []);

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        trackGenerateLead({
            lead_type: "contact",
            form_name: "Contact form",
            form_id: "contact-form",
            additional: { name, email },
        });
        trackAscFormSubmissionContact({
            form_name: "Contact form",
            form_id: "contact-form",
            submission_status: "submitted",
            page_type: "contact",
            department: "sales",
            form_type: "contact",
            element_text: "Send",
            comm_outcome: "submitted",
            additional: { name, email },
        });
        setName("");
        setEmail("");
        setMessage("");
        alert("Thanks! We'll be in touch.");
    }

    return (
        <div className="max-w-2xl mx-auto p-6">
            <h1 className="text-2xl font-semibold mb-4">Contact Us</h1>
            <form onSubmit={handleSubmit} id="contact-form" className="space-y-3">
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" className="border rounded px-3 py-2 w-full" required />
                <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" type="email" className="border rounded px-3 py-2 w-full" required />
                <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Message" className="border rounded px-3 py-2 w-full" rows={5} />
                <button className="bg-black text-white rounded px-4 py-2">Send</button>
            </form>
        </div>
    );
}


