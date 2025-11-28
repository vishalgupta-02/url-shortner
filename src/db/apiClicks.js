import { UAParser } from "ua-parser-js";
import supabase from "./supabase";

export async function getClicks(urlIds) {
  const { data, error } = await supabase
    .from("clicks")
    .select("*")
    .in("url_id", urlIds);

  if (error) {
    console.log("Error fetching clicks:", error.message);
    throw new Error("Failed to fetch clicks");
  }

  if (data) {
    console.log("Fetched clicks:", data);
  }

  return data;
}

const parser = new UAParser();

export const storeClicks = async ({ id, originalUrl }) => {
  try {
    const response = parser.getResult();
    const device = response.device.type || "desktop";

    const res = await fetch("https://ipapi.co/json");
    const { city, country_name: country } = await res.json();

    await supabase.from("clicks").insert({
      url_id: id,
      city: city || "Unknown",
      country: country || "Unknown",
      device: device,
    });

    window.location.href = originalUrl;
  } catch (error) {
    console.error("Error storing click data:", error);
  }
};
