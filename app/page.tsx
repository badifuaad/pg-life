import Link from "next/link";
import { Search, MapPin, Shield, Star } from "lucide-react";
import CitySearch from "@/components/ui/CitySearch";

const cities = [
  {
    name: "Delhi",
    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&q=80",
    pgs: "2,400+",
  },
  {
    name: "Mumbai",
    image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=400&q=80",
    pgs: "3,100+",
  },
  {
    name: "Bengaluru",
    image: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=400&q=80",
    pgs: "4,200+",
  },
  {
    name: "Hyderabad",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&q=80",
    pgs: "1,800+",
  },
];

const features = [
  {
    icon: Shield,
    title: "Verified Listings",
    desc: "Every PG is physically verified by our team before listing.",
  },
  {
    icon: Star,
    title: "Genuine Reviews",
    desc: "Real ratings from real tenants — no fake reviews allowed.",
  },
  {
    icon: MapPin,
    title: "Prime Locations",
    desc: "PGs near colleges, offices, and metro stations.",
  },
];

export default function HomePage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-red-500 via-red-600 to-rose-700 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-white blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-yellow-300 blur-3xl" />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-4 leading-tight">
            Happiness per <br />
            <span className="text-yellow-300">Square Foot</span>
          </h1>
          <p className="text-red-100 text-lg mb-10 max-w-xl mx-auto">
            Find verified, affordable paying guest accommodations across India's
            top cities.
          </p>
          <CitySearch />
        </div>
      </section>

      {/* Cities */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Major Cities</h2>
            <p className="text-gray-500 text-sm mt-1">
              Browse PGs in India's most popular cities
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {cities.map((city) => (
            <Link
              key={city.name}
              href={`/properties/${city.name}`}
              className="group relative overflow-hidden rounded-2xl aspect-square shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <img
                src={city.image}
                alt={city.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-white font-bold text-lg">{city.name}</h3>
                <p className="text-white/70 text-xs">{city.pgs} PGs</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-white border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-12">
            Why choose PG Life?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((f) => (
              <div key={f.title} className="text-center">
                <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <f.icon size={22} className="text-red-500" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 text-center py-8 text-sm">
        <p>© 2025 PG Life. All rights reserved.</p>
      </footer>
    </main>
  );
}
