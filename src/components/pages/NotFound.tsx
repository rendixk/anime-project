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
  showBackButton = true,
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
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        {showBackButton && (
          <Button variant="outline" onClick={() => navigate(-1)}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Go Back
          </Button>
        )}
        <Button>
          <Link to="/">
            <Home className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </Button>
      </div>
    </div>
  );
}
