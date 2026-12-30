type Props = {
  /** An animated WebP. It plays by itself, like a GIF, but is sharper and smaller. */
  src: string;
  /** One frame of it, for visitors whose device asks for less motion. */
  still: string;
  alt: string;
  width: number;
  height: number;
};

/** A picture that moves. next/image isn't used because it doesn't resize animated pictures. */
export default function AnimatedImage({ src, still, alt, width, height }: Props) {
  return (
    <picture>
      <source srcSet={still} media="(prefers-reduced-motion: reduce)" />
      <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" className="h-auto w-full" />
    </picture>
  );
}
