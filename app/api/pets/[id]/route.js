import { NextResponse } from "next/server";
import petsData from "@/data/pets.json";

export async function GET(request, { params }) {
  const { id } = await params;

  const pet = petsData.pets.find((pet) => pet.id === Number(id));


  if (!pet) {
    return NextResponse.json({ message: "Pet not found" }, { status: 404 });
  }

  return NextResponse.json(pet);
}

