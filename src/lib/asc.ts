// src/lib/asc.ts
"use client";

// Lightweight ASC GA4 v1.1 helper for automotive events pushed into GTM dataLayer

export type Vehicle = {
    vin: string; // Vehicle Identifier, primary key
    year: number;
    make: string;
    model: string;
    trim?: string;
    price?: number; // Asking price
    msrp?: number;
    body_style?: string;
    vehicle_condition?: "new" | "used" | "certified";
    mileage?: number;
    exterior_color?: string;
    interior_color?: string;
    transmission?: string;
    drivetrain?: string;
    fuel_type?: string;
    stock_number?: string;
    image_url?: string;
};

type Dictionary = Record<string, unknown>;

function isBrowser(): boolean {
    return typeof window !== "undefined" && typeof (window as any).dataLayer !== "undefined";
}

export function pushToDataLayer(payload: Dictionary) {
    if (typeof window === "undefined") return;
    (window as any).dataLayer = (window as any).dataLayer || [];
    (window as any).dataLayer.push(payload);
}

export function buildVehicleItem(vehicle: Vehicle) {
    const nameParts = [vehicle.year, vehicle.make, vehicle.model, vehicle.trim]
        .filter(Boolean)
        .join(" ");

    return {
        item_id: vehicle.vin, // GA4 item id
        item_name: nameParts,
        item_brand: vehicle.make,
        item_category: vehicle.vehicle_condition, // new/used/certified
        item_variant: vehicle.trim,
        price: vehicle.price ?? vehicle.msrp,
        // ASC recommended automotive details as custom item params
        vin: vehicle.vin,
        year: vehicle.year,
        make: vehicle.make,
        model: vehicle.model,
        trim: vehicle.trim,
        msrp: vehicle.msrp,
        body_style: vehicle.body_style,
        mileage: vehicle.mileage,
        exterior_color: vehicle.exterior_color,
        interior_color: vehicle.interior_color,
        transmission: vehicle.transmission,
        drivetrain: vehicle.drivetrain,
        fuel_type: vehicle.fuel_type,
        stock_number: vehicle.stock_number,
        image_url: vehicle.image_url,
    };
}

export function trackPageView(params?: { page_location?: string; page_title?: string }) {
    pushToDataLayer({
        event: "page_view",
        ...params,
    });
}

// ---------------- ASC helpers ----------------
function getEnvOwner(): string | undefined {
    const owner = process.env.NEXT_PUBLIC_ASC_EVENT_OWNER;
    return owner ? sanitizeLowerUnderscore(owner) : undefined;
}

function sanitizeLowerUnderscore(value: string): string {
    return value.trim().toLowerCase().replace(/\s+/g, "_");
}

function getPageLocation(): string | undefined {
    if (typeof window === "undefined") return undefined;
    try {
        return window.location.href;
    } catch {
        return undefined;
    }
}

function getPageTitle(): string | undefined {
    if (typeof document === "undefined") return undefined;
    return document.title || undefined;
}

type CommonAsc = {
    event_owner?: string;
    page_type?: string;
    page_location?: string;
    page_title?: string;
    comm_type?: string;
};

function commonAsc(base?: Partial<CommonAsc>): CommonAsc {
    return {
        event_owner: base?.event_owner ?? getEnvOwner(),
        page_type: base?.page_type,
        page_location: base?.page_location ?? getPageLocation(),
        page_title: base?.page_title ?? getPageTitle(),
        ...(base?.comm_type ? { comm_type: sanitizeLowerUnderscore(base.comm_type) } : {}),
    };
}

export function trackAscPageview(args?: { page_type?: string }) {
    pushToDataLayer({
        event: "asc_pageview",
        ...commonAsc({ page_type: args?.page_type }),
    });
}

export function trackViewItemList(args: {
    list_name: string;
    list_id?: string;
    vehicles: Vehicle[];
    filters?: Dictionary;
    search_term?: string;
}) {
    const { list_name, list_id, vehicles, filters, search_term } = args;
    pushToDataLayer({
        event: "view_item_list",
        item_list_name: list_name,
        item_list_id: list_id,
        search_term,
        filters,
        items: vehicles.map(buildVehicleItem),
    });
    // ASC mirror
    pushToDataLayer({
        event: "asc_itemlist_pageview",
        ...commonAsc({ page_type: "itemlist" }),
        item_list_name: list_name,
        item_list_id: list_id,
        search_term,
        filters,
        items: vehicles.map(buildVehicleItem),
    });
}

export function trackSelectItem(args: {
    list_name: string;
    vehicle: Vehicle;
    index?: number;
}) {
    const { list_name, vehicle, index } = args;
    pushToDataLayer({
        event: "select_item",
        item_list_name: list_name,
        index,
        items: [buildVehicleItem(vehicle)],
    });
}

export function trackViewItem(vehicle: Vehicle) {
    pushToDataLayer({
        event: "view_item",
        items: [buildVehicleItem(vehicle)],
    });
    pushToDataLayer({
        event: "asc_item_pageview",
        ...commonAsc({ page_type: "item" }),
        items: [buildVehicleItem(vehicle)],
    });
}

export function trackGenerateLead(args: {
    lead_type:
    | "contact"
    | "finance"
    | "trade_in"
    | "test_drive"
    | "service"
    | "special_offer";
    form_name?: string;
    form_id?: string;
    vehicle?: Vehicle;
    additional?: Dictionary;
}) {
    const { lead_type, form_name, form_id, vehicle, additional } = args;
    pushToDataLayer({
        event: "generate_lead",
        lead_type,
        form_name,
        form_id,
        ...(vehicle ? { items: [buildVehicleItem(vehicle)] } : {}),
        ...additional,
    });
}

export function trackSearchInventory(args: {
    search_term?: string;
    filters?: Dictionary;
}) {
    const { search_term, filters } = args;
    pushToDataLayer({
        event: "search",
        search_term,
        filters,
    });
}

export function trackClickToCall(args: { phone_number: string; context?: string }) {
    pushToDataLayer({
        event: "click_to_call",
        phone_number: args.phone_number,
        context: args.context,
    });
    pushToDataLayer({
        event: "asc_click_to_call",
        ...commonAsc({ page_type: "contact", comm_type: "voice" }),
        phone_number: args.phone_number,
        context: args.context,
    });
}

export function trackClickDirections(args: { context?: string }) {
    pushToDataLayer({
        event: "click_directions",
        context: args.context,
    });
}

// ASC form submission events (category-specific)
export type AscFormCategory =
    | "sales"
    | "service"
    | "parts"
    | "finance"
    | "test_drive"
    | "trade_in"
    | "contact"
    | (string & {});

export type AscFormSubmissionParams = {
    form_name: string;
    form_id: string;
    form_category: AscFormCategory;
    submission_status?: "initiated" | "submitted" | "error" | "abandoned";
    page_type?: string;
    page_title?: string;
    page_location?: string;
    comm_type?: string; // defaults to 'form'
    comm_outcome?: string; // e.g., submitted/success/error
    submission_id?: string;
    element_text?: string;
    department?: string; // sales/service/parts/finance
    form_type?: string; // application/appointment/appraisal/order/contact/offer_claim
    vehicle?: Vehicle;
    additional?: Dictionary;
};

function generateSubmissionId(): string {
    const rand = Math.random().toString(36).slice(2, 8);
    return `sub_${Date.now()}_${rand}`;
}

function pushAscFormSubmission(eventName: string, params: AscFormSubmissionParams) {
    const {
        form_name,
        form_id,
        form_category,
        submission_status,
        page_type,
        page_title,
        page_location,
        comm_type,
        comm_outcome,
        submission_id,
        element_text,
        department,
        form_type,
        vehicle,
        additional,
    } = params;

    const payload = {
        ...commonAsc({ page_type, comm_type: comm_type ?? "form", page_title, page_location }),
        event: eventName,
        event_owner: getEnvOwner(),
        form_name,
        form_id,
        form_category,
        form_type,
        submission_status,
        comm_outcome: comm_outcome ?? submission_status ?? "submitted",
        submission_id: submission_id ?? generateSubmissionId(),
        element_text,
        department,
        ...(vehicle ? { items: [buildVehicleItem(vehicle)] } : {}),
        ...additional,
    } as Dictionary;

    pushToDataLayer(payload);
}

export function trackAscFormSubmission(params: AscFormSubmissionParams) {
    pushAscFormSubmission("asc_form_submission", {
        ...params,
        page_title: params.page_title ?? getPageTitle(),
        page_location: params.page_location ?? getPageLocation(),
    });
}

export function trackAscFormSubmissionSales(params: Omit<AscFormSubmissionParams, "form_category">) {
    const base = { ...params, form_category: "sales" as const };
    trackAscFormSubmission(base);
    pushAscFormSubmission("asc_form_submission_sales", base);
}

export function trackAscFormSubmissionService(params: Omit<AscFormSubmissionParams, "form_category">) {
    const base = { ...params, form_category: "service" as const };
    trackAscFormSubmission(base);
    pushAscFormSubmission("asc_form_submission_service", base);
}

export function trackAscFormSubmissionParts(params: Omit<AscFormSubmissionParams, "form_category">) {
    const base = { ...params, form_category: "parts" as const };
    trackAscFormSubmission(base);
    pushAscFormSubmission("asc_form_submission_parts", base);
}

export function trackAscFormSubmissionFinance(params: Omit<AscFormSubmissionParams, "form_category">) {
    const base = { ...params, form_category: "finance" as const };
    trackAscFormSubmission(base);
    pushAscFormSubmission("asc_form_submission_finance", base);
}

export function trackAscFormSubmissionTestDrive(params: Omit<AscFormSubmissionParams, "form_category">) {
    const base = { ...params, form_category: "test_drive" as const };
    trackAscFormSubmission(base);
    pushAscFormSubmission("asc_form_submission_test_drive", base);
}

export function trackAscFormSubmissionTradeIn(params: Omit<AscFormSubmissionParams, "form_category">) {
    const base = { ...params, form_category: "trade_in" as const };
    trackAscFormSubmission(base);
    pushAscFormSubmission("asc_form_submission_trade_in", base);
}

export function trackAscFormSubmissionContact(params: Omit<AscFormSubmissionParams, "form_category">) {
    const base = { ...params, form_category: "contact" as const };
    trackAscFormSubmission(base);
    pushAscFormSubmission("asc_form_submission_contact", base);
}


