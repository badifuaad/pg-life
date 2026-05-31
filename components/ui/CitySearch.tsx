"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export default function CitySearch() {
  const [city, setCity] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (city.trim()) router.push(`/properties/${encodeURIComponent(city.trim())}`);
  };

  return (
    <form onSubmit={handleSearch} className="flex max-w-lg mx-auto">
      <div className="flex flex-1 bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="flex items-center pl-4 text-gray-400">
          <Search size={18} />
        </div>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name e.g. Delhi, Mumbai..."
          className="flex-1 px-4 py-4 text-gray-900 text-sm focus:outline-none"
        />
        <button
          type="submit"
          className="bg-red-500 hover:bg-red-600 text-white px-6 py-4 font-medium text-sm transition-colors"
        >
          Search
        </button>
      </div>
    </form>
  );
}
