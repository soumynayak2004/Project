
import React from "react";
import backgroundVideo from "../assets/scraap.webm";

function VideoBackground() {
  return (
    <>
      <video
        className="page-video-background"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      >
        <source src={backgroundVideo} type="video/webm" />
      </video>
      <div className="page-video-overlay" />
    </>
  );
}

export default VideoBackground;

