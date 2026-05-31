import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getPropertiesByCity } from "@/lib/data";
import { createServerClient } from "@/lib/supabase-server";
import { getLikedPropertyIds } from "@/lib/data";
import PropertyCard from "@/components/ui/PropertyCard";

interface Props {
  params: { city: string };
}

export async function generateMetadata({ params }: Props) {
  return {
    title: `PGs in ${params.city} | PG Life`,
  };
}

export default async function PropertiesPage({ params }: Props) {
  const city = decodeURIComponent(params.city);
  const properties = await getPropertiesByCity(city);

  const supabase = createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  const likedIds = user ? await getLikedPropertyIds(user.id) : [];

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-red-500 transition-colors">Home</Link>
        <ChevronRight size={14} />
        <span className="text-gray-900 font-medium">{city}</span>
      </nav>

      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            PGs in {city}
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            {properties.length} properties found
          </p>
        </div>
      </div>

      {properties.length === 0 ? (
        <div className="text-center py-24">
          <div className="text-5xl mb-4">🏠</div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            No PGs found in {city}
          </h2>
          <p className="text-gray-500 text-sm mb-6">
            Try searching for Delhi, Mumbai, Bengaluru, or Hyderabad
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl text-sm font-medium transition-colors"
          >
            Back to Home
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              isLiked={likedIds.includes(property.id)}
              userId={user?.id ?? null}
            />
          ))}
        </div>
      )}
    </main>
  );
}
