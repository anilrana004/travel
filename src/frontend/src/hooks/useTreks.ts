import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { Trek as BackendTrek } from "../backend.d.ts";
import { TREKS } from "../data/treks";

export type { BackendTrek };

export function useTreks() {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<BackendTrek[]>({
    queryKey: ["treks"],
    queryFn: async () => {
      if (!actor) return [];
      try {
        const result = await actor.getTreks();
        return result;
      } catch {
        // Fallback: map static data to backend shape
        return TREKS.map((t) => ({
          id: BigInt(t.id),
          name: t.name,
          slug: t.slug,
          state: t.state,
          duration: BigInt(t.duration),
          altitude: BigInt(t.altitude),
          difficulty: t.difficulty,
          price: BigInt(t.price),
          rating: t.rating,
          reviewCount: BigInt(t.reviewCount),
          description: t.description,
          shortDesc: t.shortDesc ?? "",
          image: t.image,
          images: t.images,
          category: t.category,
          bestSeason: t.bestSeason,
          distance: BigInt(t.distance),
          startPoint: t.startPoint,
          endPoint: t.endPoint,
          trekType: t.trekType,
          isActive: t.isActive,
          isFeatured: t.isFeatured,
        })) as BackendTrek[];
      }
    },
    enabled: !isFetching,
  });
}
