import type { MetadataRoute } from "next";
import { property } from "@/data/property";
import { rooms } from "@/data/rooms";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = property.siteUrl;
  const staticRoutes = [
    "",
    "/rooms",
    "/amenities",
    "/gallery",
    "/about",
    "/events",
    "/book",
    "/contact",
    "/house-rules",
    "/checkout",
    "/privacy",
    "/terms",
  ];

  const roomRoutes = rooms.map((room) => `/rooms/${room.slug}`);

  return [...staticRoutes, ...roomRoutes].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
