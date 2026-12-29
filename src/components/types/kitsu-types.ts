export interface KitsuAnimeResponse {
  data: KitsuAnime[];
  meta?: {
    count: number;
  };
  links?: {
    first?: string;
    next?: string;
    last?: string;
  };
}

export interface KitsuSingleAnimeResponse {
  data: KitsuAnime;
  include?: KitsuIncludedResource[];
}

export interface KitsuAnime {
  id: string;
  type: string;
  attributes: KitsuAnimeAttributes;
  relationships?: {
    categories?: { data: { id: string; type: string }[] };
    episodes?: { data: { id: string; type: string }[] };
  };
}

export interface KitsuIncludedResource {
  id: string;
  type: string; // e.g., "categories", "genres", "episodes", "characters"
  attributes: {
    title?: string;
    name?: string;
    canonicalTitle?: string;
    number?: number;
    synopsis?: string | null;
    airdate?: string | null;
    length?: number | null;
    image?: {
      original?: string;
      medium?: string;
    } | null;
    thumbnail?: {
      original?: string;
    } | null;
  };
}

export interface KitsuAnimeAttributes {
  slug: string;
  canonicalTitle: string;
  titles: {
    en?: string;
    en_jp?: string;
    ja_jp?: string;
  };
  synopsis: string | null;
  averageRating: string | null; // e.g., "82.34" (out of 100)
  userCount: number | null;
  favoritesCount: number | null;
  popularityRank: number | null;
  ratingRank: number | null;
  status: string | null; // e.g., "finished", "current"
  subtype: string | null; // e.g., "TV", "movie", "OVA"
  showType: string | null;
  episodeCount: number | null;
  episodeLength: number | null; // minutes per episode
  startDate: string | null; // e.g., "1998-04-03"
  endDate: string | null;
  posterImage: KitsuImage | null;
  coverImage: KitsuImage | null;
  youtubeVideoId: string | null;
}

export interface KitsuImage {
  tiny?: string;
  small?: string;
  medium?: string;
  large?: string;
  original?: string;
}
