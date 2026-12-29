import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";

export const AnimeCardSkeleton = () => {
  return (
    <Card className="h-full gap-0 overflow-hidden rounded-2xl border-border p-0">
      {/* Poster Image Placeholder */}
      <Skeleton className="h-56 w-full rounded-none" />

      <CardContent className="flex flex-col gap-4 p-5">
        {/* Badge, Title, Synopsis */}
        <div className="flex flex-col gap-2">
          <Skeleton className="h-5 w-16 rounded-full" />
          <Skeleton className="h-5 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>

        {/* Runtime & Status Rows */}
        <div className="flex flex-col gap-1.5">
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-4 w-2/5" />
        </div>

        <Separator />

        {/* Footer: Fans & Details Button */}
        <div className="flex items-center justify-between gap-2">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-8 w-24 rounded-full" />
        </div>
      </CardContent>
    </Card>
  );
};
