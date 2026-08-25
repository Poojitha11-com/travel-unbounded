import { ObjectId } from "mongodb";

export interface Enquiry {
  _id?: ObjectId;
  fullName: string;
  countryCode: string;
  contactNumber: string;
  email: string;
  dateOfTravel: string;
  numberOfPeople: number;
  hotelCategory: "Standard" | "Deluxe" | "Luxury";
  numberOfChildren: number;
  createdAt: Date;
}