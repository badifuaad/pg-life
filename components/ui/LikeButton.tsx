"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import { createClient } from "@/lib/supabase-client";

interface Props {
  propertyId: string;
  userId: string | null;
  isLiked: boolean;
}

export default function LikeButton({ propertyId, userId, isLiked }: Props) {
  const [liked, setLiked] = useState(isLiked);
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  const toggle = async () => {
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
        .eq("property_id", propertyId);
      setLiked(false);
    } else {
      await supabase
        .from("liked_properties")
        .insert({ user_id: userId, property_id: propertyId });
      setLiked(true);
    }
    setLoading(false);
  };

  return (
    <button
      onClick={toggle}
      disabled={loading}
      className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-medium transition-all ${
        liked
          ? "bg-red-50 border-red-200 text-red-500"
          : "bg-white border-gray-200 text-gray-500 hover:border-red-200 hover:text-red-400"
      }`}
    >
      <Heart size={16} fill={liked ? "currentColor" : "none"} />
      {liked ? "Saved" : "Save"}
    </button>
  );
}
