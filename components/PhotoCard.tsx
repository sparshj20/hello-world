"use client";

import { useRef } from "react";

export interface PhotoData {
  id: number;
  src?: string;
  caption: string;
  location: string;
  date: string;
  story?: string;
  // Which part of the photo the square tile keeps, as CSS object-position (e.g. "center bottom", "30% 50%").
  position?: string;
}

// Square tile; clicking opens the whole photo in a pop-over with its details.
export default function PhotoCard({ photo }: { photo: PhotoData }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const details = [photo.location, photo.date].filter(Boolean).join(" · ");

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-label={`${photo.caption}: view full photo`}
        className="block w-full aspect-square overflow-hidden rounded-md cursor-zoom-in hover:opacity-90"
        style={{ background: "var(--color-border)" }}
      >
        {photo.src && (
          <img
            src={photo.src}
            alt={photo.caption}
            loading="lazy"
            className="w-full h-full object-cover"
            style={{ objectPosition: photo.position ?? "center" }}
          />
        )}
      </button>

      <dialog
        ref={dialogRef}
        aria-label={photo.caption}
        // A click on the dimmed backdrop lands on the dialog itself, so it closes the pop-over.
        onClick={(e) => e.target === e.currentTarget && dialogRef.current?.close()}
        className="m-auto p-0 bg-transparent max-w-[92vw] backdrop:bg-black/85"
      >
        <figure className="flex flex-col items-center gap-3">
          {photo.src && (
            <img src={photo.src} alt={photo.caption} className="max-w-[92vw] max-h-[80vh] object-contain rounded-md" />
          )}
          <figcaption className="text-center text-sm" style={{ color: "#e8e8e8" }}>
            <span className="font-semibold">{photo.caption}</span>
            {details && <span style={{ color: "#a0a0a0" }}> · {details}</span>}
            {photo.story && <p className="mt-1 max-w-prose" style={{ color: "#c8c8c8" }}>{photo.story}</p>}
          </figcaption>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="text-sm underline underline-offset-4 hover:opacity-70"
            style={{ color: "#e8e8e8" }}
          >
            Close
          </button>
        </figure>
      </dialog>
    </>
  );
}
