import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight, MapPin, Star, IndianRupee, Users, Wifi, Car, Utensils, Zap, Droplets, Shield, Tv } from "lucide-react";
import { getPropertyById, getLikedPropertyIds } from "@/lib/data";
import { createServerClient } from "@/lib/supabase-server";
import LikeButton from "@/components/ui/LikeButton";

interface Props {
  params: { id: string };
}

const amenityIcons: Record<string, React.ElementType> = {
  WiFi: Wifi,
  Parking: Car,
  Meals: Utensils,
  AC: Zap,
  Laundry: Droplets,
  Security: Shield,
  TV: Tv,
};

export default async function PropertyDetailPage({ params }: Props) {
  const property = await getPropertyById(params.id);
  if (!property) notFound();

  const supabase = createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  const likedIds = user ? await getLikedPropertyIds(user.id) : [];
  const isLiked = likedIds.includes(property.id);

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-red-500 transition-colors">Home</Link>
        <ChevronRight size={14} />
        <Link href={`/properties/${property.city}`} className="hover:text-red-500 transition-colors">
          {property.city}
        </Link>
        <ChevronRight size={14} />
        <span className="text-gray-900 font-medium line-clamp-1">{property.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left column */}
        <div className="lg:col-span-2">
          {/* Image */}
          <div className="rounded-2xl overflow-hidden aspect-video mb-6 shadow-sm">
            <img
              src={property.image_url}
              alt={property.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Title row */}
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{property.name}</h1>
              <div className="flex items-center gap-1.5 text-gray-500 text-sm mt-1">
                <MapPin size={14} />
                <span>{property.address}, {property.city}</span>
              </div>
            </div>
            <LikeButton
              propertyId={property.id}
              userId={user?.id ?? null}
              isLiked={isLiked}
            />
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-6">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  size={16}
                  className={s <= Math.round(property.rating) ? "text-yellow-400 fill-yellow-400" : "text-gray-200 fill-gray-200"}
                />
              ))}
            </div>
            <span className="font-semibold text-gray-900">{property.rating.toFixed(1)}</span>
            <span className="text-gray-500 text-sm">({property.total_ratings} reviews)</span>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h2 className="font-semibold text-gray-900 mb-2">About this PG</h2>
            <p className="text-gray-600 text-sm leading-relaxed">{property.description}</p>
          </div>

          {/* Amenities */}
          {property.amenities?.length > 0 && (
            <div>
              <h2 className="font-semibold text-gray-900 mb-3">Amenities</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {property.amenities.map((a) => {
                  const Icon = amenityIcons[a] ?? Shield;
                  return (
                    <div key={a} className="flex items-center gap-2.5 bg-gray-50 rounded-xl px-3 py-2.5">
                      <Icon size={16} className="text-red-500 shrink-0" />
                      <span className="text-sm text-gray-700">{a}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right column — pricing card */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sticky top-24">
            <div className="flex items-baseline gap-1 mb-1">
              <IndianRupee size={20} className="text-gray-900 mt-1" />
              <span className="text-3xl font-bold text-gray-900">
                {property.price_per_month.toLocaleString("en-IN")}
              </span>
            </div>
            <p className="text-gray-500 text-sm mb-6">per month</p>

            <div className="flex flex-col gap-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">City</span>
                <span className="font-medium text-gray-900">{property.city}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Gender</span>
                <span className="font-medium text-gray-900 capitalize">
                  {property.gender === "any" ? "Co-ed" : property.gender + " only"}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Rating</span>
                <span className="font-medium text-gray-900">{property.rating} / 5</span>
              </div>
            </div>

            <button className="w-full bg-red-500 hover:bg-red-600 text-white font-medium py-3 rounded-xl transition-colors text-sm">
              Contact Owner
            </button>
            <p className="text-center text-xs text-gray-400 mt-3">
              Free to contact. No booking fee.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
