"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { VideoPlayer } from "./VideoPlayer";
import type { Playlist } from "@/lib/youtube";

function shortName(title: string): string {
  return title.split(/[:|]/)[0].trim();
}

/** One playlist player, with buttons to switch between playlists. */
export function PlaylistPicker({ playlists }: { playlists: Playlist[] }) {
  const [idx, setIdx] = useState(0);
  if (!playlists.length) return null;
  const active = playlists[idx];

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-x-6 gap-y-1">
        {playlists.map((p, i) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setIdx(i)}
            aria-pressed={i === idx}
            className={cn(
              "min-h-11 cursor-pointer border-b-2 text-left text-base font-medium transition-colors",
              i === idx
                ? "border-accent text-ink"
                : "border-transparent text-accent-2 underline decoration-1 underline-offset-4 hover:text-accent-deep",
            )}
          >
            {shortName(p.title)}
          </button>
        ))}
      </div>
      <VideoPlayer key={active.id} playlist={active} />
    </div>
  );
}
