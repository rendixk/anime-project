import { FileQuestion, ArrowLeft, Home } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface NotFoundProps {
  title?: string;
  description?: string;
  showBackButton?: boolean;
}

export function NotFoundPage({
  title = "Page not found",
  description = "Sorry, we couldn't find the page you're looking for. It might have been moved or deleted.",
}: NotFoundProps) {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      {/* Subtle Icon Badge */}
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
        <FileQuestion className="h-8 w-8 text-muted-foreground" />
      </div>

      {/* Status & Heading */}
      <p className="text-sm font-semibold tracking-wider text-primary uppercase">
        404 Error
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h1>
      <p className="mt-3 max-w-md text-base text-muted-foreground">
        {description}
      </p>

      {/* Recovery Actions */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Button
          variant="outline"
          onClick={() => navigate(-1)}
          className="inline-flex cursor-pointer items-center justify-center gap-2"
        >
          <ArrowLeft className="size-4" />
          <span>Go Back</span>
        </Button>

        <Button className="cursor-pointer">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2"
          >
            <Home className="size-4" />
            <span>Back to Home</span>
          </Link>
        </Button>
      </div>
    </div>
  );
}
