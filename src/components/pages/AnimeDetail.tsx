import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Heart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getKitsuAnimeDetail } from "../api/kitsu-api";
import type { KitsuAnime, KitsuIncludedResource } from "@/components/types/kitsu-types";
import { Skeleton } from "../ui/skeleton";

export const AnimeDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [anime, setAnime] = useState<KitsuAnime | null>(null);
  const [included, setIncluded] = useState<KitsuIncludedResource[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [showFullSynopsis, setShowFullSynopsis] = useState<boolean>(false);

  useEffect(() => {
    if (!id) return;
    const loadDetail = async () => {
      try {
        const res = await getKitsuAnimeDetail(id);
        setAnime(res.anime);
        setIncluded(res.included);
        setError("");
      } catch (err: unknown) {
        const error = err as {
          response?: {
            status?: number;
            data?: { errors?: Array<{ detail?: string }> };
          };
          message?: string;
        };
        const status = error.response?.status;
        const apiMsg =
          error.response?.data?.errors?.[0]?.detail ??
          error.message ??
          "Unknown error";
        setError(`Error ${status ?? ""}: ${apiMsg} (id=${id})`);
      } finally {
        setLoading(false);
      }
    };

    loadDetail();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background pb-12">
      {/* Banner placeholder */}
      <Skeleton className="h-56 w-full rounded-none sm:h-72" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="-mt-16 flex flex-col gap-6 sm:-mt-28 sm:flex-row">
          {/* Poster placeholder */}
          <Skeleton className="relative z-10 aspect-[2/3] w-36 shrink-0 rounded-xl sm:w-48" />

          <div className="flex flex-1 flex-col gap-4 pt-2 sm:pt-32">
            <Skeleton className="h-8 w-2/3" />
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-10 w-36 rounded-lg" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
        </div>
      </div>
    </div>
    );
  }

  if (error || !anime) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
        <p className="text-destructive">{error || "Anime not found."}</p>
        <Button variant="outline" onClick={() => navigate(-1)}>
          <ArrowLeft className="mr-2 size-4" /> Go Back
        </Button>
      </div>
    );
  }

  const attr = anime.attributes;
  const title = attr.titles.en ?? attr.canonicalTitle;
  const year = attr.startDate ? attr.startDate.slice(0, 4) : "N/A";
  const coverImg =
    attr.coverImage?.large ??
    attr.coverImage?.original ??
    attr.posterImage?.original ??
    "";
  const posterImg =
    attr.posterImage?.large ??
    attr.posterImage?.medium ??
    attr.posterImage?.original ??
    "";

  const tags = included.filter(
    (item) => item.type === "categories" || item.type === "genres"
  );

  const airedText =
    attr.startDate && attr.endDate
      ? `${attr.startDate} to ${attr.endDate}`
      : attr.startDate ?? "Unknown";

  return (
    <div className="min-h-screen bg-background pb-12 text-foreground">
      {/* 1. Sticky Back Button Bar */}
      <div className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 px-4 py-3 backdrop-blur-md">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => navigate(-1)}
          className="cursor-pointer rounded-full"
        >
          <ArrowLeft className="mr-1.5 size-4" />
          Back
        </Button>
      </div>

      {/* 2. Hero Cover Banner */}
      <div className="relative h-56 w-full overflow-hidden bg-muted sm:h-72">
        {coverImg && (
          <img
            src={coverImg}
            alt={title}
            className="h-full w-full object-cover object-center"
          />
        )}
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row">
          <div className="relative z-10 -mt-16 w-36 shrink-0 sm:-mt-28 sm:w-48">
            <div className="overflow-hidden rounded-xl border border-border bg-card shadow-lg">
              {posterImg ? (
                <img
                  src={posterImg}
                  alt={title}
                  className="aspect-[2/3] w-full object-cover object-top"
                />
              ) : (
                <div className="flex aspect-[2/3] items-center justify-center bg-muted text-xs text-muted-foreground">
                  No Poster
                </div>
              )}
            </div>
          </div>

          <div className="flex-1 pt-2 sm:pt-4">
            <div className="flex flex-wrap items-baseline gap-2">
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                {title}
              </h1>
              <span className="text-lg text-muted-foreground">{year}</span>
            </div>

            {attr.averageRating && (
              <p className="mt-1 text-sm font-semibold text-emerald-500">
                {Number(attr.averageRating).toFixed(1)}% Community Approval
              </p>
            )}

            {/* Synopsis */}
            <div className="mt-5">
              <p
                className={`text-sm leading-relaxed text-muted-foreground ${
                  showFullSynopsis ? "" : "line-clamp-4"
                }`}
              >
                {attr.synopsis ?? "No synopsis available."}
              </p>
              {attr.synopsis && attr.synopsis.length > 220 && (
                <button
                  type="button"
                  onClick={() => setShowFullSynopsis((prev) => !prev)}
                  className="mt-1 cursor-pointer text-sm font-medium text-primary hover:underline"
                >
                  {showFullSynopsis ? "show less" : "read more"}
                </button>
              )}
            </div>

            {/* Category / Genre Tags */}
            {tags.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <Badge
                    key={tag.id}
                    variant="outline"
                    className="rounded-md px-2.5 py-1 text-xs font-normal"
                  >
                    {tag.attributes.title ?? tag.attributes.name}
                  </Badge>
                ))}
              </div>
            )}

            {/* Ranking Row */}
            <div className="mt-5 flex flex-wrap gap-6 text-sm text-muted-foreground">
              {attr.popularityRank && (
                <div className="flex items-center gap-1.5">
                  <Heart className="size-4 fill-rose-500 text-rose-500" />
                  <span>Rank #{attr.popularityRank} (Most Popular Anime)</span>
                </div>
              )}
              {attr.ratingRank && (
                <div className="flex items-center gap-1.5">
                  <Star className="size-4 fill-amber-400 text-amber-400" />
                  <span>Rank #{attr.ratingRank} (Highest Rated Anime)</span>
                </div>
              )}
            </div>

            {/* Anime Details Grid Card */}
            <div className="mt-8 rounded-xl border border-border bg-card p-5">
              <h2 className="mb-4 text-base font-semibold">Anime Details</h2>
              <div className="grid grid-cols-1 gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
                <div>
                  <span className="font-medium text-foreground">English: </span>
                  <span className="text-muted-foreground">
                    {attr.titles.en ?? "N/A"}
                  </span>
                </div>
                <div>
                  <span className="font-medium text-foreground">Japanese: </span>
                  <span className="text-muted-foreground">
                    {attr.titles.ja_jp ?? "N/A"}
                  </span>
                </div>
                <div>
                  <span className="font-medium text-foreground">Romaji: </span>
                  <span className="text-muted-foreground">
                    {attr.titles.en_jp ?? attr.canonicalTitle}
                  </span>
                </div>
                <div>
                  <span className="font-medium text-foreground">Type: </span>
                  <span className="uppercase text-muted-foreground">
                    {attr.subtype ?? attr.showType ?? "N/A"}
                  </span>
                </div>
                <div>
                  <span className="font-medium text-foreground">Episodes: </span>
                  <span className="text-muted-foreground">
                    {attr.episodeCount ?? "?"}
                  </span>
                </div>
                <div>
                  <span className="font-medium text-foreground">Status: </span>
                  <span className="capitalize text-muted-foreground">
                    {attr.status ?? "Unknown"}
                  </span>
                </div>
                <div className="sm:col-span-2">
                  <span className="font-medium text-foreground">Aired: </span>
                  <span className="text-muted-foreground">{airedText}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
