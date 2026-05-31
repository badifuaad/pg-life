import { createServerClient } from "./supabase-server";
import type { Property } from "@/types";

export async function getPropertiesByCity(city: string): Promise<Property[]> {
  const supabase = createServerClient();
  const { data, error } = await supabase
    .from("properties")
    .select("*")
    .ilike("city", city)
    .order("rating", { ascending: false });

  if (error) {
    console.error("[getPropertiesByCity]", error.message);
    return [];
  }
  return data ?? [];
}

export async function getPropertyById(id: string): Promise<Property | null> {
  const supabase = createServerClient();
  const { data, error } = await supabase
    .from("properties")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error("[getPropertyById]", error.message);
    return null;
  }
  return data;
}

export async function getLikedPropertyIds(userId: string): Promise<string[]> {
  const supabase = createServerClient();
  const { data } = await supabase
    .from("liked_properties")
    .select("property_id")
    .eq("user_id", userId);

  return (data ?? []).map((r) => r.property_id);
}

export async function getLikedProperties(userId: string): Promise<Property[]> {
  const supabase = createServerClient();
  const { data, error } = await supabase
    .from("liked_properties")
    .select("properties(*)")
    .eq("user_id", userId);

  if (error) {
    console.error("[getLikedProperties]", error.message);
    return [];
  }

  return (data ?? [])
    .map((r: any) => r.properties)
    .filter(Boolean) as Property[];
}
