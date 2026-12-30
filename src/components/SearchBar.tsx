import { Search, X } from "lucide-react";
import React, { useEffect, useRef, useState, type SyntheticEvent } from "react";
import { Button } from "./ui/button";

interface SearchBarProps {
  onSearch: (query: string) => void;
  initialQuery?: string;
}

export const SearchBar = ({ initialQuery = "", onSearch }: SearchBarProps) => {
  const [input, setInput] = useState(initialQuery);
  // const isInitialRender = useRef(true);

  useEffect(() => {
    // if (isInitialRender.current) {
    //   isInitialRender.current = false;
    //   return;
    // }

    const timer = setTimeout(() => {
      onSearch(input.trim());
    }, 400);

    return () => clearTimeout(timer);
  }, [input, onSearch]);

  const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearch(input.trim());
  };

  const handleClear = () => {
    setInput("");
    onSearch("");
  };

  return (
    <div className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
      <form
        onSubmit={handleSubmit}
        className="mx-auto flex w-full max-w-xl items-center gap-2 px-6 py-4"
      >
        <div className="relative flex-1">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Search anime (e.g., Naruto, Frieren)..."
            className="h-10 w-full rounded-full border border-border bg-card pr-9 pl-9 text-sm text-foreground outline-none focus:border-primary"
          />
          {input && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              aria-label="Clear search"
            >
              <X className="size-4" />
            </button>
          )}
        </div>

        <Button type="submit" className="cursor-pointer rounded-full px-5">
          Search
        </Button>
      </form>
    </div>
  );
};
