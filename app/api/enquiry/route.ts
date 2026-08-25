import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function POST(request: Request) {
  try {
    const data = await request.json();

    const client = await clientPromise;

    const db = client.db("travel-unbounded");

    const enquiry = {
      fullName: data.fullName,
      countryCode: data.countryCode,
      contactNumber: data.contactNumber,
      email: data.email,
      dateOfTravel: data.dateOfTravel,
      numberOfPeople: data.numberOfPeople,
      hotelCategory: data.hotelCategory,
      numberOfChildren: data.numberOfChildren,
      createdAt: new Date(),
    };

    await db.collection("enquiries").insertOne(enquiry);

    return NextResponse.json(
      {
        success: true,
        message: "Enquiry submitted successfully!",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Database error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong while saving your enquiry.",
      },
      { status: 500 }
    );
  }
}