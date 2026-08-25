export default function About() {
  return (
    <main className="min-h-screen bg-stone-50 text-gray-900">
      {/* Hero */}
      <section className="bg-emerald-800 px-6 py-32 text-center text-white">
        <p className="text-sm font-semibold uppercase tracking-[0.3em]">
          Travel Unbounded
        </p>

        <h1 className="mt-4 text-5xl font-bold md:text-6xl">
          About Us
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-emerald-100">
          India&apos;s Most Trusted Experiential Travel Experts
        </p>
      </section>

      {/* Company Story */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-700">
          Our Story
        </p>

        <h2 className="mt-3 text-4xl font-bold">
          Journeys built around people
        </h2>

        <div className="mt-8 space-y-5 text-lg leading-8 text-gray-600">
          <p>
            Travel Unbounded was born from a simple belief — that the best
            journeys aren&apos;t sold from a catalogue. They&apos;re built
            around the people taking them.
          </p>

          <p>
            Headquartered in Bangalore with offices in Kerala and Nairobi, we
            design trips that blend comfort, culture, and raw nature.
          </p>

          <p>
            Every destination, resort, and activity we recommend has been
            personally experienced by our team.
          </p>

          <p>
            From spotting the Big Five at dawn in the Masai Mara to cruising
            Ha Long Bay at sunset — we go where real stories are written, and
            we bring you along.
          </p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-700">
              Why Choose Us
            </p>

            <h2 className="mt-3 text-4xl font-bold">
              Travel designed around you
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl bg-stone-50 p-6">
              <h3 className="text-xl font-bold">Vetted Experiences</h3>
              <p className="mt-3 text-gray-600">
                We recommend experiences personally experienced and carefully
                selected by our team.
              </p>
            </div>

            <div className="rounded-2xl bg-stone-50 p-6">
              <h3 className="text-xl font-bold">Local Guides</h3>
              <p className="mt-3 text-gray-600">
                Connect with local experts who understand the destination.
              </p>
            </div>

            <div className="rounded-2xl bg-stone-50 p-6">
              <h3 className="text-xl font-bold">Custom Itineraries</h3>
              <p className="mt-3 text-gray-600">
                Your trip is planned around your interests, comfort and
                preferences.
              </p>
            </div>

            <div className="rounded-2xl bg-stone-50 p-6">
              <h3 className="text-xl font-bold">24x7 Support</h3>
              <p className="mt-3 text-gray-600">
                Our team is available to support you throughout your journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Offices */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-700">
            Our Locations
          </p>

          <h2 className="mt-3 text-4xl font-bold">
            Find us around the world
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-7 shadow-md">
            <h3 className="text-2xl font-bold">Bengaluru</h3>
            <p className="mt-4 leading-7 text-gray-600">
              541, 7th Main Rd, HAL 2nd Stage
              <br />
              Indiranagar, Bengaluru – 560008
              <br />
              India
            </p>
          </div>

          <div className="rounded-2xl bg-white p-7 shadow-md">
            <h3 className="text-2xl font-bold">Kochi</h3>
            <p className="mt-4 leading-7 text-gray-600">
              LR Towers, S Janatha Road
              <br />
              Palavivatton, Kochi – 682025
              <br />
              India
            </p>
          </div>

          <div className="rounded-2xl bg-white p-7 shadow-md">
            <h3 className="text-2xl font-bold">Nairobi</h3>
            <p className="mt-4 leading-7 text-gray-600">
              Westpark Towers, Muthithi Road
              <br />
              Nairobi, P.O. Box 6950
              <br />
              Postal Code 00100
              <br />
              Kenya
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-emerald-800 px-6 py-20 text-center text-white">
        <h2 className="text-4xl font-bold">
          Let&apos;s plan your next adventure
        </h2>

        <a
          href="/contact"
          className="mt-8 inline-block rounded-full bg-white px-8 py-4 font-semibold text-emerald-800 hover:bg-emerald-50"
        >
          Plan Your Trip
        </a>
      </section>
    </main>
  );
}