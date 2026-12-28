import React, { useEffect, useState } from "react";
import type { JikanAnime } from "../../types/jikan-types";
import { JikanAllAnime } from "../../api/jikan-api";
import AnimeCard from "@/components/shadcn-space/card/card-24";

export const AllAnime = () => {
  const [animeData, setAnimeData] = useState<JikanAnime[] | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await JikanAllAnime();
        setAnimeData(res);
      } catch (error) {
        console.error(error);
        setError("something went wrong");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading)
    return <p className="p-6 text-sm text-muted-foreground">Loading...</p>;
  if (error) return <p className="p-6 text-sm text-destructive">{error}</p>;

  return (
    <React.Fragment>
      <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {animeData?.map((anime) => (
          <AnimeCard key={anime.mal_id} anime={anime} />
        ))}
      </div>
    </React.Fragment>
  );
};
