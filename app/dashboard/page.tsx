import { redirect } from "next/navigation";
import Link from "next/link";
import { Heart, MapPin, IndianRupee, Star } from "lucide-react";
import { createServerClient } from "@/lib/supabase-server";
import { getLikedProperties } from "@/lib/data";

export default async function DashboardPage() {
  const supabase = createServerClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/");

  const likedProperties = await getLikedProperties(user.id);
  const name = user.user_metadata?.full_name || user.email?.split("@")[0] || "there";

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Hey, {name} 👋
        </h1>
        <p className="text-gray-500 text-sm mt-1">{user.email}</p>
      </div>

      {/* Saved Properties */}
      <div>
        <div className="flex items-center gap-2 mb-6">
          <Heart size={18} className="text-red-500" />
          <h2 className="text-lg font-semibold text-gray-900">Saved Properties</h2>
          <span className="bg-red-50 text-red-500 text-xs font-medium px-2 py-0.5 rounded-full">
            {likedProperties.length}
          </span>
        </div>

        {likedProperties.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
            <div className="text-5xl mb-4">💔</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No saved properties yet
            </h3>
            <p className="text-gray-500 text-sm mb-6">
              Browse PGs and tap the heart icon to save them here.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl text-sm font-medium transition-colors"
            >
              Browse PGs
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {likedProperties.map((property) => (
              <Link key={property.id} href={`/property/${property.id}`}>
                <article className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-gray-100 group">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={property.image_url}
                      alt={property.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 text-sm mb-1 line-clamp-1">
                      {property.name}
                    </h3>
                    <div className="flex items-center gap-1 text-gray-500 text-xs mb-3">
                      <MapPin size={12} />
                      <span className="line-clamp-1">{property.address}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-0.5 text-sm font-semibold text-gray-900">
                        <IndianRupee size={13} />
                        <span>{property.price_per_month.toLocaleString("en-IN")}</span>
                        <span className="text-gray-400 font-normal text-xs">/mo</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star size={12} className="text-yellow-400 fill-yellow-400" />
                        <span className="text-sm text-gray-700">{property.rating.toFixed(1)}</span>
                      </div>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
