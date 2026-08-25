const indiaDestinations = [
  {
    name: "Kerala",
    description: "Explore peaceful backwaters, beaches and beautiful nature.",
    price: "₹25,000",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Himachal Pradesh",
    description: "Discover mountains, valleys and unforgettable hill experiences.",
    price: "₹22,000",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Ladakh",
    description: "Experience dramatic landscapes, monasteries and adventure.",
    price: "₹30,000",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Andaman",
    description: "Relax on beautiful beaches and enjoy island adventures.",
    price: "₹28,000",
    image:
      "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Goa",
    description: "Enjoy beaches, culture, food and unforgettable sunsets.",
    price: "₹20,000",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=80",
  },
];

const internationalDestinations = [
  {
    name: "Kenya",
    description: "Experience wildlife safaris and the beauty of the Masai Mara.",
    price: "₹85,000",
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Vietnam",
    description: "Explore vibrant cities, local culture and Ha Long Bay.",
    price: "₹55,000",
    image:
      "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Tanzania",
    description: "Discover the Serengeti and incredible African wildlife.",
    price: "₹95,000",
    image:
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Iceland",
    description: "See waterfalls, glaciers and breathtaking natural landscapes.",
    price: "₹1,20,000",
    image:
      "https://images.unsplash.com/photo-1529963183134-61a90db47eaf?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Sri Lanka",
    description: "Experience beaches, tea plantations and rich island culture.",
    price: "₹45,000",
    image:
      "https://images.unsplash.com/photo-1586613838821-8f9b4f5f7f0f?auto=format&fit=crop&w=900&q=80",
  },
];

function DestinationCard({
  destination,
}: {
  destination: {
    name: string;
    description: string;
    price: string;
    image: string;
  };
}) {
  return (
    <div className="group overflow-hidden rounded-2xl bg-white shadow-lg transition hover:-translate-y-2 hover:shadow-2xl">
      <div
        className="h-56 bg-cover bg-center transition duration-500 group-hover:scale-105"
        style={{ backgroundImage: `url(${destination.image})` }}
      />

      <div className="p-5">
        <h3 className="text-2xl font-bold text-gray-900">
          {destination.name}
        </h3>

        <p className="mt-2 min-h-14 text-gray-600">
          {destination.description}
        </p>

        <p className="mt-4 text-lg font-semibold text-emerald-700">
          Starting from {destination.price}
        </p>

        <div className="mt-5 flex gap-3">
          <button className="rounded-full border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-100">
            View Details
          </button>

          <a
            href="/contact"
            className="rounded-full bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800"
          >
            Enquire
          </a>
        </div>
      </div>
    </div>
  );
}

function DestinationSection({
  title,
  destinations,
}: {
  title: string;
  destinations: typeof indiaDestinations;
}) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="mb-10 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-700">
          Discover
        </p>

        <h2 className="mt-2 text-4xl font-bold text-gray-900 md:text-5xl">
          {title}
        </h2>
      </div>

      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {destinations.map((destination) => (
          <DestinationCard
            key={destination.name}
            destination={destination}
          />
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-50 text-gray-900">
      
      {/* Hero */}
      <section
        className="flex min-h-screen items-center bg-cover bg-center px-6 pt-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.45),rgba(0,0,0,0.55)),url('https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=2000&q=85')",
        }}
      >
        <div className="mx-auto w-full max-w-7xl">
          <div className="max-w-3xl text-white">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em]">
              Travel Unbounded
            </p>

            <h1 className="text-5xl font-bold leading-tight md:text-7xl">
              Journeys beyond the ordinary.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/90 md:text-xl">
              Discover meaningful journeys built around people, culture,
              comfort and unforgettable experiences.
            </p>

            <a
              href="/contact"
              className="mt-8 inline-block rounded-full bg-white px-7 py-4 font-semibold text-gray-900 transition hover:bg-emerald-100"
            >
              Plan Your Trip →
            </a>
          </div>
        </div>
      </section>

      {/* India */}
      <DestinationSection
        title="India Destinations"
        destinations={indiaDestinations}
      />

      {/* International */}
      <div className="bg-white">
        <DestinationSection
          title="International Destinations"
          destinations={internationalDestinations}
        />
      </div>

      {/* CTA */}
      <section className="bg-emerald-800 px-6 py-20 text-center text-white">
        <h2 className="text-4xl font-bold md:text-5xl">
          Ready to plan your journey?
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-lg text-emerald-100">
          Tell us what kind of experience you are looking for and our travel
          experts will help you plan it.
        </p>

        <a
          href="/contact"
          className="mt-8 inline-block rounded-full bg-white px-8 py-4 font-semibold text-emerald-800 hover:bg-emerald-50"
        >
          Send an Enquiry
        </a>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 px-6 py-10 text-center text-gray-400">
        <p className="text-lg font-semibold text-white">TRAVEL UNBOUNDED</p>
        <p className="mt-2">
          Experiential travel designed around you.
        </p>
        <p className="mt-5 text-sm">
          © 2026 Travel Unbounded. All rights reserved.
        </p>
      </footer>
    </main>
  );
}