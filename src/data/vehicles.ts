// src/data/vehicles.ts
import { Vehicle } from "@/lib/asc";

export const vehicles: Vehicle[] = [
    {
        vin: "JT4BG22K7S1234567",
        year: 2024,
        make: "Toyota",
        model: "Camry",
        trim: "SE",
        price: 28995,
        msrp: 30995,
        body_style: "Sedan",
        vehicle_condition: "new",
        mileage: 12,
        exterior_color: "Wind Chill Pearl",
        interior_color: "Black",
        transmission: "Automatic",
        drivetrain: "FWD",
        fuel_type: "Gasoline",
        stock_number: "T240123",
        image_url: "/camry.jpg",
    },
    {
        vin: "2T3RFREV0GW765432",
        year: 2021,
        make: "Toyota",
        model: "RAV4",
        trim: "XLE",
        price: 25995,
        msrp: 27995,
        body_style: "SUV",
        vehicle_condition: "used",
        mileage: 24350,
        exterior_color: "Magnetic Gray",
        interior_color: "Gray",
        transmission: "Automatic",
        drivetrain: "AWD",
        fuel_type: "Gasoline",
        stock_number: "U210987",
        image_url: "/rav4.jpg",
    },
    {
        vin: "JTEAAAAH1RJ987654",
        year: 2025,
        make: "Toyota",
        model: "Grand Highlander",
        trim: "Limited",
        price: 45995,
        msrp: 47995,
        body_style: "SUV",
        vehicle_condition: "new",
        mileage: 8,
        exterior_color: "Blueprint",
        interior_color: "Saddle Tan",
        transmission: "Automatic",
        drivetrain: "AWD",
        fuel_type: "Hybrid",
        stock_number: "T250045",
        image_url: "/grand-highlander.jpg",
    },
];

export function getVehicleByVin(vin: string): Vehicle | undefined {
    return vehicles.find((v) => v.vin === vin);
}


