import { useEffect, useState } from "react";
import type { KitsuAnime } from "../../types/kitsu-types";
import { getKitsuAllAnime } from "@/components/api/kitsu-api";
import AnimeCard from "@/components/shadcn-space/card/card-24";

export const AllAnime = () => {
  const [animeData, setAnimeData] = useState<KitsuAnime[] | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    let cancelled = false;

    const loadData = async () => {
      try {
        const res = await getKitsuAllAnime();
        if (!cancelled) {
          setAnimeData(res);
        }
      } catch (err) {
        if (!cancelled) {
          console.error(err);
          setError("something went wrong");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadData();

    return () => {
      cancelled = true;
    };
  }, []);

  if (loading)
    return <p className="p-6 text-sm text-muted-foreground">Loading...</p>;
  if (error) return <p className="p-6 text-sm text-destructive">{error}</p>;

  return (
    <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {animeData?.map((anime) => (
        <AnimeCard key={anime.id} anime={anime} />
      ))}
    </div>
  );
};
