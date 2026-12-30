"use client";

import { useEffect } from "react";

// Starts the About video when the visitor arrives from the home page thumbnail.
export default function PlayOnArrival() {
  useEffect(() => {
    if (!new URLSearchParams(window.location.search).has("play")) return;
    const timer = setTimeout(() => {
      const video = document.querySelector<HTMLVideoElement>("#about-video");
      if (!video) return;
      video.scrollIntoView({ block: "end" });
      // Browsers may block sound without a tap, so fall back to muted playback.
      video.play().catch(() => {
        video.muted = true;
        video.play();
      });
    }, 300);
    return () => clearTimeout(timer);
  }, []);
  return null;
}
