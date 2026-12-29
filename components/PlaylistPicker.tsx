"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { CHOICE, CHOSEN, NOT_CHOSEN } from "./choice";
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
      <div
        role="group"
        aria-label="Choose a series"
        className="mb-6 grid gap-px overflow-hidden rounded-sm sm:auto-cols-fr sm:grid-flow-col"
      >
        {playlists.map((p, i) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setIdx(i)}
            aria-pressed={i === idx}
            className={cn(CHOICE, "text-left", i === idx ? CHOSEN : NOT_CHOSEN)}
          >
            {shortName(p.title)}
          </button>
        ))}
      </div>
      <VideoPlayer key={active.id} playlist={active} />
    </div>
  );
}
