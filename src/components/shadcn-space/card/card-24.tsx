import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Clock, ExternalLink, Star, Tv, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type { KitsuAnime } from "@/components/types/kitsu-types";
import { Link } from "react-router-dom";

export interface AnimeCardProps {
  anime: KitsuAnime;
}

const contentVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: "easeOut" as const },
  },
};

const MotionButton = motion.create(Button);
const MotionSeparator = motion.create(Separator);

const AnimeCard = ({ anime }: AnimeCardProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const attr = anime.attributes;
  const image =
    attr.posterImage?.large ??
    attr.posterImage?.medium ??
    attr.posterImage?.original ??
    "";
  const title = attr.titles.en ?? attr.canonicalTitle;
  const year = attr.startDate ? attr.startDate.slice(0, 4) : "N/A";
  const ratingOutOf10 = attr.averageRating
    ? (Number(attr.averageRating) / 10).toFixed(1)
    : null;
  const category = (attr.subtype ?? attr.showType ?? "Anime").toUpperCase();
  const description = attr.synopsis ?? "No synopsis available.";
  const runtime = `${attr.episodeCount ?? "?"} eps • ${
    attr.episodeLength ? `${attr.episodeLength} min` : "Unknown"
  }`;
  const statusText = attr.status
    ? attr.status.charAt(0).toUpperCase() + attr.status.slice(1)
    : "Unknown Status";
  const fansText = attr.userCount
    ? `${attr.userCount.toLocaleString()} fans`
    : "N/A";
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full"
    >
      <Card className="group h-full gap-0 overflow-hidden rounded-2xl border-border p-0">
        <div className="relative h-56 w-full overflow-hidden">
          {image ? (
            <img
              src={image}
              alt={title}
              className="h-full w-full object-cover object-top transition-transform duration-600 ease-out group-hover:scale-108"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-muted text-sm text-muted-foreground">
              No image
            </div>
          )}

          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 16,
              delay: 0.25,
            }}
            className="absolute top-3 left-3 flex min-w-13 flex-col items-center overflow-hidden rounded-lg bg-card px-0"
          >
            <span className="w-full bg-primary px-2 py-0.5 text-center text-[10px] font-semibold tracking-wide text-primary-foreground">
              YEAR
            </span>
            <span className="px-2 py-1 text-base font-bold leading-none text-foreground">
              {year}
            </span>
          </motion.div>

          {ratingOutOf10 && (
            <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-card/90 px-2.5 py-1 text-xs font-semibold text-foreground backdrop-blur-sm">
              <Star className="size-3.5 fill-yellow-400 text-yellow-400" />
              <span>{ratingOutOf10}</span>
            </div>
          )}
        </div>

        <CardContent className="p-5">
          <motion.div
            variants={contentVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="flex flex-col gap-4"
          >
            <motion.div variants={itemVariants} className="flex flex-col gap-2">
              <Badge className="w-fit rounded-full">{category}</Badge>
              <p className="line-clamp-1 text-base font-semibold text-foreground">
                {title}
              </p>
              <p className="line-clamp-2 text-sm text-muted-foreground">
                {description}
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex flex-col gap-1.5"
            >
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="size-4 shrink-0" />
                <span className="line-clamp-1">{runtime}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Tv className="size-4 shrink-0" />
                <span className="line-clamp-1">{statusText}</span>
              </div>
            </motion.div>

            <MotionSeparator variants={itemVariants} />

            <motion.div
              variants={itemVariants}
              className="flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Users className="size-4 shrink-0" />
                <span>{fansText}</span>
              </div>

              <MotionButton
                size="sm"
                className="cursor-pointer rounded-full"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to={`/anime/${anime.id}`}
                  className="inline-flex items-center justify-center gap-1.5"
                >
                  <ExternalLink className="size-4 shrink-0" />
                  <span>Details</span>
                </Link>
              </MotionButton>
            </motion.div>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default AnimeCard;
