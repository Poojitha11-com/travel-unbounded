"use client";

import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: "",
    countryCode: "+91",
    contactNumber: "",
    email: "",
    dateOfTravel: "",
    numberOfPeople: 1,
    hotelCategory: "Standard",
    numberOfChildren: 0,
  });
const [loading, setLoading] = useState(false);
const [message, setMessage] = useState("");
const [error, setError] = useState("");
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]:
        name === "numberOfPeople" || name === "numberOfChildren"
          ? Number(value)
          : value,
    });
  };

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  setMessage("");
  setError("");

  if (!formData.fullName.trim()) {
    setError("Please enter your full name.");
    return;
  }

  if (!/^[A-Za-z ]+$/.test(formData.fullName.trim())) {
    setError("Full name should contain only letters.");
    return;
  }

  if (!formData.contactNumber.trim()) {
    setError("Please enter your contact number.");
    return;
  }

  if (!/^[0-9]{10}$/.test(formData.contactNumber)) {
    setError("Please enter a valid 10-digit phone number.");
    return;
  }

  if (!formData.email.trim()) {
    setError("Please enter your email address.");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    setError("Please enter a valid email address.");
    return;
  }

  const today = new Date().toISOString().split("T")[0];

  if (!formData.dateOfTravel || formData.dateOfTravel <= today) {
    setError("Please select a future travel date.");
    return;
  }

  if (formData.numberOfPeople < 1) {
    setError("Number of people must be at least 1.");
    return;
  }

  if (formData.numberOfChildren < 0) {
    setError("Number of children cannot be negative.");
    return;
  }

  setLoading(true);

  try {
    const response = await fetch("/api/enquiry", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const result = await response.json();

    if (!response.ok) {
      setError(result.message || "Something went wrong.");
      return;
    }

    setMessage("Enquiry submitted successfully!");
  } catch {
    setError("Something went wrong. Please try again.");
  } finally {
    setLoading(false);
  }
};
  return (
    <main className="min-h-screen bg-stone-50 px-6 pb-20 pt-32">
      <div className="mx-auto max-w-3xl">
        {/* Heading */}
        <div className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-700">
            Travel Unbounded
          </p>

          <h1 className="mt-3 text-4xl font-bold md:text-5xl">
            Plan Your Trip
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-gray-600">
            Tell us about your travel plans and our travel experts will help
            create an unforgettable experience.
          </p>
        </div>

        {/* Form */}
        {error && (
  <div className="mb-6 rounded-xl bg-red-50 p-4 text-red-700">
    {error}
  </div>
)}

{message && (
  <div className="mb-6 rounded-xl bg-green-50 p-4 text-green-700">
    {message}
  </div>
)}
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl bg-white p-6 shadow-xl md:p-10"
        >
          <div className="grid gap-6 md:grid-cols-2">
            {/* Full Name */}
            <div className="md:col-span-2">
              <label className="mb-2 block font-medium">
                Full Name *
              </label>

              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-emerald-600"
              />
            </div>

            {/* Country Code */}
            <div>
              <label className="mb-2 block font-medium">
                Country Code *
              </label>

              <select
                name="countryCode"
                value={formData.countryCode}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-emerald-600"
              >
                <option value="+91">India (+91)</option>
                <option value="+1">USA (+1)</option>
                <option value="+44">UK (+44)</option>
                <option value="+254">Kenya (+254)</option>
              </select>
            </div>

            {/* Contact Number */}
            <div>
              <label className="mb-2 block font-medium">
                Contact Number *
              </label>

              <input
                type="tel"
                name="contactNumber"
                value={formData.contactNumber}
                onChange={handleChange}
                placeholder="Enter phone number"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-emerald-600"
              />
            </div>

            {/* Email */}
            <div className="md:col-span-2">
              <label className="mb-2 block font-medium">
                Email *
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="example@email.com"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-emerald-600"
              />
            </div>

            {/* Date */}
            <div>
              <label className="mb-2 block font-medium">
                Date of Travel *
              </label>

              <input
                type="date"
                name="dateOfTravel"
                value={formData.dateOfTravel}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-emerald-600"
              />
            </div>

            {/* People */}
            <div>
              <label className="mb-2 block font-medium">
                Number of People *
              </label>

              <input
                type="number"
                name="numberOfPeople"
                min="1"
                value={formData.numberOfPeople}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-emerald-600"
              />
            </div>

            {/* Hotel */}
            <div>
              <label className="mb-2 block font-medium">
                Hotel Category *
              </label>

              <select
                name="hotelCategory"
                value={formData.hotelCategory}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-emerald-600"
              >
                <option value="Standard">Standard</option>
                <option value="Deluxe">Deluxe</option>
                <option value="Luxury">Luxury</option>
              </select>
            </div>

            {/* Children */}
            <div>
              <label className="mb-2 block font-medium">
                Number of Children
              </label>

              <input
                type="number"
                name="numberOfChildren"
                min="0"
                value={formData.numberOfChildren}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-emerald-600"
              />
            </div>
          </div>

          {/* Submit */}
          <button
  type="submit"
  disabled={loading}
  className="mt-8 w-full rounded-xl bg-emerald-700 px-6 py-4 font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
>
  {loading ? "Submitting..." : "Submit Enquiry"}
</button>
        </form>
      </div>
    </main>
  );
}