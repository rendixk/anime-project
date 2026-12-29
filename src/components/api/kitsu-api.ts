import axios from "axios";
import type { KitsuAnime, KitsuAnimeResponse, KitsuIncludedResource, KitsuSingleAnimeResponse } from "../types/kitsu-types";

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
};

export const getKitsuAnimeDetail = async (id: string): Promise<{anime: KitsuAnime, included: KitsuIncludedResource[]}> => {
  try {
    const res = await kitsuClient.get<KitsuSingleAnimeResponse>(`/anime/${id}`, {
      params: {
        include: "categories.genres"
      }
    });
    return {
      anime: res.data.data,
      included: res.data.include ?? []
    }
  } catch (error) {
    console.error("failed to fetch specific anime", error)
    throw error;
  }
}
