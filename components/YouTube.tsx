"use client";

import { useState } from "react";

interface YouTubeProps {
  id: string;
  title: string;
}

export default function YouTube({ id, title }: YouTubeProps) {
  const [playing, setPlaying] = useState(false);
  const [quality, setQuality] = useState("maxresdefault");

  // Older videos have no maxres thumbnail: YouTube serves a 120px placeholder.
  const checkThumbnail = (img: HTMLImageElement | null) => {
    if (img?.complete && img.naturalWidth <= 120) setQuality("hqdefault");
  };

  return (
    <div className="relative mx-auto my-6 aspect-video w-full max-w-xl overflow-hidden bg-black">
      {playing ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube.com/embed/${id}?autoplay=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${title}`}
          className="group absolute inset-0 h-full w-full cursor-pointer"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={checkThumbnail}
            onLoad={(e) => checkThumbnail(e.currentTarget)}
            src={`https://i.ytimg.com/vi/${id}/${quality}.jpg`}
            alt=""
            className="absolute inset-0 !m-0 h-full w-full object-cover"
          />
          <span className="absolute inset-x-0 top-0 truncate bg-gradient-to-b from-black/70 to-transparent px-4 pt-3 pb-8 text-left font-medium text-white">
            {title}
          </span>
          <span className="absolute top-1/2 left-1/2 flex h-12 w-17 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl bg-black/70 transition-colors group-hover:bg-red-600">
            <svg viewBox="0 0 24 24" className="h-7 w-7 fill-white" aria-hidden>
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
