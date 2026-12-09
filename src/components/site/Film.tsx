"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { useState } from "react";

/** Click-to-play project film. Video is not downloaded until the visitor presses play. */
export function Film({ src, poster, label }: { src: string; poster: string; label: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="sx-film">
      {playing ? (
        <video src={encodeURI(src)} controls autoPlay playsInline />
      ) : (
        <>
          <Image src={poster} alt="" fill sizes="(min-width: 1240px) 1200px, 100vw" style={{ objectFit: "cover" }} />
          <button type="button" className="sx-film__play" onClick={() => setPlaying(true)} aria-label={`Play video: ${label}`}>
            <span className="sx-film__btn">
              <Play size={30} fill="currentColor" aria-hidden />
            </span>
            <span>{label}</span>
          </button>
        </>
      )}
    </div>
  );
}
