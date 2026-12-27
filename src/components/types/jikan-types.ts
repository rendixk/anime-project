export interface JikanAllAnimes {
  data: JikanAnime[];
  pagination: JikanPagination;
}

export interface JikanAnime {
  mal_id: number;
  url: string;
  images: JikanAnimeImages;
  trailer: JikanTrailer;
  approved: boolean;
  titles: JikanTitle[];
  title: string;
  title_english: string | null;
  title_japanese: string | null;
  title_synonyms: string[];
  type: string | null;
  source: string | null;
  episodes: number | null;
  status: string | null;
  airing: boolean;
  aired: JikanAired;
  duration: string | null;
  rating: string | null;
  score: number | null;
  scored_by: number | null;
  rank: number | null;
  popularity: number | null;
  members: number | null;
  favorites: number | null;
  synopsis: string | null;
  background: string | null;
  season: string | null;
  year: number | null;
  broadcast: JikanBroadcast;
  producers: JikanMalUrl[];
  licensors: JikanMalUrl[];
  studios: JikanMalUrl[];
  genres: JikanMalUrl[];
  explicit_genres: JikanMalUrl[];
  themes: JikanMalUrl[];
  demographics: JikanMalUrl[];
}

export interface JikanAnimeImages {
  jpg: JikanImageFormat;
  webp: JikanImageFormat;
}

export interface JikanImageFormat {
  image_url: string | null;
  small_image_url: string | null;
  large_image_url: string | null;
}

export interface JikanTrailer {
  youtube_id: string | null;
  url: string | null;
  embed_url: string | null;
}

export interface JikanTitle {
  type: string;
  title: string;
}

export interface JikanAired {
  from: string | null;
  to: string | null;
  prop: {
    from: JikanDateProp;
    to: JikanDateProp;
    string: string | null;
  };
}

export interface JikanDateProp {
  day: number | null;
  month: number | null;
  year: number | null;
}

export interface JikanBroadcast {
  day: string | null;
  time: string | null;
  timezone: string | null;
  string: string | null;
}

export interface JikanMalUrl {
  mal_id: number;
  type: string;
  name: string;
  url: string;
}

export interface JikanPagination {
  last_visible_page: number;
  has_next_page: boolean;
  current_page: number;
  items: {
    count: number;
    total: number;
    per_page: number;
  };
}
