import React, { useCallback, useEffect, useState } from "react";
import type { KitsuAnime } from "../types/kitsu-types";
import { getKitsuAllAnime, searchAnime } from "@/components/api/kitsu-api";
import AnimeCard from "@/components/shadcn-space/card/card-24";
import { SearchBar } from "@/components/SearchBar";
import { AnimeCardSkeleton } from "../AnimeSkeletonCard";
import { Button } from "@base-ui/react/button";

export const AllAnime = () => {
  const [animeData, setAnimeData] = useState<KitsuAnime[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [count, setCount] = useState<number>(10);

  const handleSearch = useCallback((query: string) => {
    setSearchQuery((prev) => {
      if (prev === query) return prev;
      setCount(10);
      setError("");
      setLoading(false);
      return query;
    });
  }, []);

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

  const loadMoreHandle = () => {
    setCount((prev) => prev + count)
  };

  const visibleAnime = animeData.slice(0, count);
  const hasMore = animeData.length > count;

  if (loading)
    return <AnimeCardSkeleton/>
  if (error) return <p className="p-6 text-sm text-destructive">{error}</p>;

  return (
    <React.Fragment>
      <div className="min-h-screen">
        <SearchBar onSearch={handleSearch} />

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

        {!loading && !error && visibleAnime.length > 0 && (
          <>
          <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {animeData?.map((anime) => (
              <AnimeCard key={anime.id} anime={anime} />
            ))}
          </div>

          {hasMore && (
            <div className="flex justify-center pb-10">
              <Button onClick={loadMoreHandle}>Show More</Button>
            </div>
          )}
          </>
        )}
      </div>
    </React.Fragment>
  );
};
