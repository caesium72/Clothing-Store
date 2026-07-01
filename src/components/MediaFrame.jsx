import ModelPlaceholder from "./ModelPlaceholder";
import { paletteFromSeed } from "../lib/palette";

export default function MediaFrame({ media, seed, className = "" }) {
  if (!media) {
    return <ModelPlaceholder palette={paletteFromSeed(seed)} seed={seed} className={className} />;
  }

  if (media.media_type === "video") {
    return (
      <video
        className={`object-cover ${className}`}
        src={media.url}
        autoPlay
        muted
        loop
        playsInline
      />
    );
  }

  return <img src={media.url} alt="" className={`object-cover ${className}`} loading="lazy" />;
}
