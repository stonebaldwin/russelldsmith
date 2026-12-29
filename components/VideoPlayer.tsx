"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import type { Playlist } from "@/lib/youtube";
import { PlayLabel } from "./PlayLabel";

const ORIGIN = "https://www.youtube-nocookie.com";
const videoThumb = (id: string) => `https://i.ytimg.com/vi/${id}/mqdefault.jpg`;

function shortName(title: string): string {
  return title.split(/[:|]/)[0].trim();
}

/**
 * Playlist player: a main video with a scrollable sidebar of the
 * other videos in the playlist. Loads PAUSED (no autoplay on page load); the
 * viewer presses play, and picking a sidebar video switches + plays it.
 */
export function VideoPlayer({ playlist }: { playlist: Playlist }) {
  const videos = playlist.videos ?? [];
  const [activeId, setActiveId] = useState(videos[0]?.id ?? "");
  const [started, setStarted] = useState(false);

  if (!videos.length) return null;
  const active = videos.find((v) => v.id === activeId) ?? videos[0];

  function select(id: string) {
    setActiveId(id);
    setStarted(true);
  }

  return (
    <div className="grid gap-x-8 gap-y-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
      <div>
        <div className="relative aspect-video overflow-hidden rounded-sm bg-black">
          {started ? (
            <iframe
              key={active.id}
              className="absolute inset-0 h-full w-full"
              src={`${ORIGIN}/embed/${active.id}?autoplay=1&rel=0`}
              title={active.title}
              loading="lazy"
              allow="autoplay; encrypted-media; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={() => setStarted(true)}
              aria-label={`Play: ${active.title}`}
              className="group absolute inset-0 h-full w-full cursor-pointer"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- YouTube CDN thumbnail */}
              <img src={videoThumb(active.id)} alt="" className="h-full w-full object-cover" />
              <PlayLabel />
            </button>
          )}
        </div>
        <h3 className="h-sub mt-4">{active.title}</h3>
        <p className="mt-1 text-base text-muted">
          {shortName(playlist.title)}, {videos.length} videos
        </p>
      </div>

      <div>
        <p className="mb-2 text-base font-semibold text-ink">In this series</p>
        <ul className="flex max-h-[24rem] flex-col gap-1 overflow-y-auto lg:max-h-[30rem]">
          {videos.map((v) => (
            <li key={v.id}>
              <button
                type="button"
                onClick={() => select(v.id)}
                aria-current={v.id === active.id ? "true" : undefined}
                className={cn(
                  "flex w-full cursor-pointer gap-3 rounded-sm p-2 text-left transition-colors",
                  v.id === active.id ? "bg-accent-light" : "hover:bg-accent-pale",
                )}
              >
                <span className="relative aspect-video w-28 shrink-0 self-start overflow-hidden rounded-sm bg-accent-light">
                  {/* eslint-disable-next-line @next/next/no-img-element -- YouTube CDN thumbnail */}
                  <img
                    src={videoThumb(v.id)}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  {v.duration ? (
                    <span className="absolute right-1 bottom-1 num rounded-sm bg-black/85 px-1 text-sm leading-5 text-white">
                      {v.duration}
                    </span>
                  ) : null}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="line-clamp-3 text-sm leading-snug font-medium text-ink">
                    {v.title}
                  </span>
                  {v.id === active.id ? (
                    <span className="mt-0.5 block text-sm text-accent-2">{started ? "Playing" : "Selected"}</span>
                  ) : null}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
