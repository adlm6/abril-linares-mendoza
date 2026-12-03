import Image from "next/image";
import type { Photo } from "@/data/photos";

type PhotoMasonryProps = {
  photos: readonly Photo[];
  captions?: "hover" | "none";
  zoom?: boolean;
};

function tileFit(width: number, height: number) {
  const imageWide = width > height;
  const frameWide = width > height;
  return imageWide === frameWide ? "object-cover" : "object-contain";
}

export function PhotoMasonry({ photos, captions = "none", zoom = false }: PhotoMasonryProps) {
  return (
    <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
      {photos.map((photo) => {
        const slot = Math.min(photo.width, 480);
        return (
          <figure
            key={photo.src}
            tabIndex={captions === "hover" ? 0 : undefined}
            className="photo-card relative mb-4 inline-block w-full break-inside-avoid rounded-[20px] outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ink"
          >
            <div
              className="relative w-full overflow-hidden rounded-[20px] bg-[#e6e1d9]"
              style={{
                aspectRatio: `${photo.width} / ${photo.height}`,
                maxWidth: photo.width,
              }}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                quality={90}
                sizes={`(min-width: 1024px) ${slot}px, (min-width: 640px) min(50vw, ${photo.width}px), min(100vw, ${photo.width}px)`}
                className={zoom ? `${tileFit(photo.width, photo.height)} photo-zoom` : tileFit(photo.width, photo.height)}
              />
              {captions === "hover" ? (
                <figcaption className="photo-caption pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-4 pb-4 pt-16">
                  <span className="font-sans text-[15px] leading-snug text-paper">
                    {photo.title}
                  </span>
                </figcaption>
              ) : null}
            </div>
          </figure>
        );
      })}
    </div>
  );
}
