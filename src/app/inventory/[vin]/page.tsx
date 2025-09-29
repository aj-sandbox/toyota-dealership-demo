// src/app/inventory/[vin]/page.tsx
"use client";

import { useEffect } from "react";
import { notFound, useParams } from "next/navigation";
import { getVehicleByVin } from "@/data/vehicles";
import { trackGenerateLead, trackPageView, trackViewItem, trackAscFormSubmissionTestDrive, trackAscFormSubmissionFinance, trackAscFormSubmissionTradeIn, trackAscFormSubmissionContact } from "@/lib/asc";

export default function VehicleDetailPage() {
    const params = useParams<{ vin: string }>();
    const vin = params?.vin as string;
    const vehicle = getVehicleByVin(vin);

    if (!vehicle) {
        notFound();
    }

    useEffect(() => {
        if (!vehicle) return;
        trackPageView({ page_title: `VDP - ${vehicle.year} ${vehicle.make} ${vehicle.model}` });
        trackViewItem(vehicle);
    }, [vehicle]);

    function handleLead(type: Parameters<typeof trackGenerateLead>[0]["lead_type"]) {
        if (!vehicle) return;
        trackGenerateLead({ lead_type: type, form_name: `${type} form`, form_id: `${type}-form`, vehicle });
        // ASC specific form events
        if (type === "test_drive") {
            trackAscFormSubmissionTestDrive({ form_name: "Test drive", form_id: "test-drive-form", submission_status: "submitted", page_type: "item", department: "sales", form_type: "appointment", element_text: "Schedule Test Drive", vehicle });
        } else if (type === "finance") {
            trackAscFormSubmissionFinance({ form_name: "Finance", form_id: "finance-form", submission_status: "submitted", page_type: "item", department: "finance", form_type: "application", element_text: "Get Financing", vehicle });
        } else if (type === "trade_in") {
            trackAscFormSubmissionTradeIn({ form_name: "Trade-in", form_id: "trade-in-form", submission_status: "submitted", page_type: "item", department: "sales", form_type: "appraisal", element_text: "Trade-In Appraisal", vehicle });
        } else if (type === "contact") {
            trackAscFormSubmissionContact({ form_name: "Contact", form_id: "contact-form", submission_status: "submitted", page_type: "item", department: "sales", form_type: "contact", element_text: "Contact Dealer", vehicle });
        }
        alert(`Lead submitted: ${type}`);
    }

    if (!vehicle) return null;

    return (
        <div className="max-w-4xl mx-auto p-6">
            <h1 className="text-2xl font-semibold mb-1">{vehicle.year} {vehicle.make} {vehicle.model} {vehicle.trim}</h1>
            <div className="text-gray-600 mb-2">VIN: {vehicle.vin}</div>
            <div className="font-bold text-xl mb-4">${vehicle.price?.toLocaleString()}</div>

            <div className="grid grid-cols-2 gap-3 mb-8">
                <button onClick={() => handleLead("test_drive")} className="bg-black text-white rounded px-4 py-2">Schedule Test Drive</button>
                <button onClick={() => handleLead("finance")} className="bg-black text-white rounded px-4 py-2">Get Financing</button>
                <button onClick={() => handleLead("trade_in")} className="bg-black text-white rounded px-4 py-2">Trade-In Appraisal</button>
                <button onClick={() => handleLead("contact")} className="bg-black text-white rounded px-4 py-2">Contact Dealer</button>
            </div>

            <ul className="text-sm text-gray-700 space-y-1">
                <li>Condition: {vehicle.vehicle_condition}</li>
                <li>Body Style: {vehicle.body_style}</li>
                <li>Mileage: {vehicle.mileage?.toLocaleString()} mi</li>
                <li>Exterior: {vehicle.exterior_color}</li>
                <li>Interior: {vehicle.interior_color}</li>
                <li>Transmission: {vehicle.transmission}</li>
                <li>Drivetrain: {vehicle.drivetrain}</li>
                <li>Fuel Type: {vehicle.fuel_type}</li>
                <li>Stock #: {vehicle.stock_number}</li>
            </ul>
        </div>
    );
}


