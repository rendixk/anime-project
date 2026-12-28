import axios from "axios";
import type { KitsuAnime, KitsuAnimeResponse } from "../types/kitsu-types";

const kitsuClient = axios.create({
  baseURL: "https://kitsu.app/api/edge",
  headers: {
    Accept: "application/vnd.api+json",
    "Content-Type": "application/vnd.api+json",
  },
});

export const getKitsuAllAnime = async (): Promise<KitsuAnime[]> => {
  try {
    const res = await kitsuClient.get<KitsuAnimeResponse>("/anime");
    return res.data.data;
  } catch (error) {
    console.error("Failed to fetch Kitsu anime:", error);
    throw error;
  }
};

export const searchAnime = async (
  query: string,
  limit = 20,
  offset = 0
): Promise<KitsuAnime[]> => {
    try {
    const res = await kitsuClient.get<KitsuAnimeResponse>("/anime", {
      params: {
        "filter[text]": query,
        "page[limit]": limit,
        "page[offset]": offset,
      },
    });
    return res.data.data;
  } catch (error) {
    console.error("Failed to search Kitsu anime:", error);
    throw error;
  }
}
