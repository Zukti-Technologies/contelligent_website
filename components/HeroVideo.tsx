/** Home page hero video. Click to play; nothing downloads until the visitor presses play. */
export default function HeroVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  return (
    <div className="hero-video">
      <video controls preload="none" playsInline poster={poster} aria-label={label}>
        <source src={src} type="video/mp4" />
        Your browser can&apos;t play this video. <a href={src}>Download it</a>.
      </video>
    </div>
  );
}
