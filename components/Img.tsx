import { cn } from "../app/lib/utils";

interface ImgProps {
  src: string;
  alt?: string;
  caption?: string;
  className?: string;
}

export default function Img({ src, alt, caption, className }: ImgProps) {
  return (
    <figure className="my-6">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt ?? caption ?? ""}
        className={cn("!my-0", className)}
      />
      {caption && (
        <figcaption className="mt-2 text-center text-sm text-gray-400">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
