"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import type { Playlist } from "@/lib/youtube";
import { PlayLabel } from "./PlayLabel";

const ORIGIN = "https://www.youtube-nocookie.com";
const still = (id: string, size: "mq" | "sd" | "maxres") =>
  `https://i.ytimg.com/vi/${id}/${size}default.jpg`;

/** A few older videos have no large still; YouTube sends a 120px stand-in. */
function swapSmallStill(img: HTMLImageElement, id: string) {
  if (img.naturalWidth <= 120 && !img.src.includes("sddefault")) img.src = still(id, "sd");
}

function shortName(title: string): string {
  return title.split(/[:|]/)[0].trim();
}

/**
 * Playlist player: a main video, with the rest of the playlist in the fourth
 * column, scrolling at the height of the video. Loads PAUSED (no autoplay on page load); the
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
    <div className="cols">
      <div className="lg:col-span-3">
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
              aria-label={`Play video: ${active.title}`}
              className="group absolute inset-0 h-full w-full cursor-pointer"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- YouTube CDN thumbnail */}
              <img
                src={still(active.id, "maxres")}
                alt=""
                loading="lazy"
                onLoad={(e) => swapSmallStill(e.currentTarget, active.id)}
                className="h-full w-full object-cover"
              />
              <PlayLabel />
            </button>
          )}
        </div>
        <h3 className="h-sub mt-4">{active.title}</h3>
        <p className="text-ink-dim">
          {shortName(playlist.title)}, {videos.length} videos
        </p>
      </div>

      <div className="relative">
        <ul
          aria-label="In this series"
          className="max-h-96 overflow-y-auto border-t border-line lg:absolute lg:inset-0 lg:max-h-none"
        >
          {videos.map((v) => {
            const current = v.id === active.id;
            return (
              <li key={v.id} className="border-b border-line">
                <button
                  type="button"
                  onClick={() => select(v.id)}
                  aria-current={current ? "true" : undefined}
                  className={cn(
                    "flex w-full cursor-pointer gap-3 p-2 text-left text-sm transition-colors focus-visible:-outline-offset-2",
                    current ? "bg-card" : "hover:bg-card-hover",
                  )}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- YouTube CDN thumbnail */}
                  <img
                    src={still(v.id, "mq")}
                    alt=""
                    width={96}
                    height={54}
                    loading="lazy"
                    className="h-13.5 w-24 shrink-0 rounded-sm bg-well object-cover"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="line-clamp-2">{v.title}</span>
                    {current ? (
                      <span className="block text-brand">{started ? "Playing" : "Selected"}</span>
                    ) : v.duration ? (
                      <span className="num block text-ink-dim">{v.duration}</span>
                    ) : null}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
