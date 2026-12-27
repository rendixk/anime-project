import React, { useEffect, useState } from "react";
import type { JikanAnime } from "../../types/jikan-types";
import { JikanAllAnime } from "../../api/jikan-api";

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

  if (loading) return <p>Loading...</p>;

  if (error) return <p>{error}</p>;

  return (
    <React.Fragment>
      {animeData?.map((data) => (
        <p key={data.mal_id}>{data.title_english ?? data.title}</p>
      ))}
    </React.Fragment>
  );
};
