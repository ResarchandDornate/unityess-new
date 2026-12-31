"use client";
import { useEffect, useRef } from "react";

const VIDEO_SRC = "/assets/13%20August%20Website%20Video.mp4";
const POSTER_SRC = "/assets/img/xpand-video-poster.webp";

export default function XpandVideos() {
  const bgRef = useRef(null);
  const fgRef = useRef(null);

  useEffect(() => {
    const fg = fgRef.current;
    const bg = bgRef.current;
    if (!fg || !bg) return;

    const loadVideos = () => {
      [bg, fg].forEach((vid) => {
        if (!vid.getAttribute("src")) {
          vid.setAttribute("src", VIDEO_SRC);
          vid.load();
          vid.play().catch(() => {});
        }
      });
    };

    if (!("IntersectionObserver" in window)) {
      loadVideos();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          loadVideos();
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px" }
    );

    observer.observe(fg);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <video
        ref={bgRef}
        className="xpand-bgvideo"
        aria-hidden="true"
        muted
        loop
        playsInline
        preload="none"
        poster={POSTER_SRC}
      />
      <video
        ref={fgRef}
        id="xpandImg"
        muted
        loop
        playsInline
        preload="none"
        poster={POSTER_SRC}
      />
    </>
  );
}
