"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, Star, MapPin, IndianRupee } from "lucide-react";
import { createClient } from "@/lib/supabase-client";
import type { Property } from "@/types";

interface Props {
  property: Property;
  isLiked: boolean;
  userId: string | null;
}

const genderColors = {
  male: "bg-blue-50 text-blue-600",
  female: "bg-pink-50 text-pink-600",
  any: "bg-green-50 text-green-600",
};

export default function PropertyCard({ property, isLiked, userId }: Props) {
  const [liked, setLiked] = useState(isLiked);
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  const toggleLike = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!userId) {
      alert("Please login to save properties.");
      return;
    }
    setLoading(true);
    if (liked) {
      await supabase
        .from("liked_properties")
        .delete()
        .eq("user_id", userId)
        .eq("property_id", property.id);
      setLiked(false);
    } else {
      await supabase
        .from("liked_properties")
        .insert({ user_id: userId, property_id: property.id });
      setLiked(true);
    }
    setLoading(false);
  };

  return (
    <Link href={`/property/${property.id}`}>
      <article className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 border border-gray-100 group cursor-pointer">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={property.image_url}
            alt={property.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <button
            onClick={toggleLike}
            disabled={loading}
            className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-all ${
              liked
                ? "bg-red-500 text-white"
                : "bg-white text-gray-400 hover:text-red-400"
            }`}
          >
            <Heart size={16} fill={liked ? "currentColor" : "none"} />
          </button>
          <span
            className={`absolute top-3 left-3 text-xs font-medium px-2.5 py-1 rounded-full capitalize ${
              genderColors[property.gender]
            }`}
          >
            {property.gender === "any" ? "Co-ed" : property.gender + " only"}
          </span>
        </div>

        {/* Content */}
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
              <IndianRupee size={14} />
              <span>{property.price_per_month.toLocaleString("en-IN")}</span>
              <span className="text-gray-400 font-normal text-xs">/mo</span>
            </div>
            <div className="flex items-center gap-1">
              <Star size={13} className="text-yellow-400 fill-yellow-400" />
              <span className="text-sm font-medium text-gray-700">
                {property.rating.toFixed(1)}
              </span>
              <span className="text-xs text-gray-400">
                ({property.total_ratings})
              </span>
            </div>
          </div>

          {/* Amenities */}
          {property.amenities?.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {property.amenities.slice(0, 3).map((a) => (
                <span
                  key={a}
                  className="text-xs bg-gray-50 text-gray-500 px-2 py-0.5 rounded-full"
                >
                  {a}
                </span>
              ))}
              {property.amenities.length > 3 && (
                <span className="text-xs text-gray-400">
                  +{property.amenities.length - 3} more
                </span>
              )}
            </div>
          )}
        </div>
      </article>
    </Link>
  );
}
