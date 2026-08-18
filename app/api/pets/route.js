import { NextResponse } from "next/server";
import petsData from "@/data/pets.json";
export async function GET() {
    return NextResponse.json(petsData.pets);
}