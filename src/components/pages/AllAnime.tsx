import React, { useCallback, useEffect, useState } from "react";
import type { KitsuAnime } from "../types/kitsu-types";
import { getKitsuAllAnime, searchAnime } from "@/components/api/kitsu-api";
import AnimeCard from "@/components/shadcn-space/card/card-24";
import { SearchBar } from "@/components/SearchBar";
import { AnimeCardSkeleton } from "../AnimeSkeletonCard";
import { useSearchParams } from "react-router-dom";

export const AllAnime = () => {
  const [animeData, setAnimeData] = useState<KitsuAnime[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [searchParams, setSearchParams] = useSearchParams();

  const searchQuery = searchParams.get("q") || "";

  const handleSearch = useCallback((query: string) => {
    if(query === searchQuery) return;

    setLoading(false);
    setError("");

    if (query) {
      setSearchParams({ q: query }, { replace: true });
    }
    else {
      setSearchParams({}, { replace: true });
    }
  }, [searchQuery, setSearchParams]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = searchQuery ? await searchAnime(searchQuery) : await getKitsuAllAnime();
        setAnimeData(res);
      } catch (err) {
          console.error(err);
          setError("something went wrong");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [searchQuery]);

  if (loading)
    return <AnimeCardSkeleton/>
  if (error) return <p className="p-6 text-sm text-destructive">{error}</p>;

  return (
    <React.Fragment>
      <div className="min-h-screen">
        <SearchBar onSearch={handleSearch} initialQuery={searchQuery} />

        {loading && (
          <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <AnimeCardSkeleton key={i} />
            ))}
          </div>
        )}

        {!loading && error && (
          <p className="p-6 text-center text-sm text-destructive">{error}</p>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {animeData?.map((anime) => (
              <AnimeCard key={anime.id} anime={anime} />
            ))}
          </div>
        )}
      </div>
    </React.Fragment>
  );
};
