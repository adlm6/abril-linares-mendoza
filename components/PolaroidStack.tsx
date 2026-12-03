import Image from "next/image";
import type { ExperiencePhoto } from "@/data/content";

type PolaroidStackProps = {
  photos: readonly ExperiencePhoto[];
};

const sidePad = 6;
const topPad = 6;
const bottomPad = 22;

function contentWidth(photo: ExperiencePhoto) {
  return photo.width > photo.height ? 220 : 156;
}

export function PolaroidStack({ photos }: PolaroidStackProps) {
  if (photos.length === 0) {
    return null;
  }

  let cursor = 8;
  const frames = photos.map((photo, index) => {
    const inner = contentWidth(photo);
    const innerHeight = inner * (photo.height / photo.width);
    const frameHeight = innerHeight + topPad + bottomPad;
    const frame = {
      photo,
      inner,
      frameWidth: inner + sidePad * 2,
      frameHeight,
      left: index % 2 === 0 ? 0 : 28,
      top: cursor,
      rotate: index % 2 === 0 ? -4 : 3.5,
      z: index + 1,
    };
    cursor += frameHeight - 12;
    return frame;
  });
  const height = Math.max(...frames.map((frame) => frame.top + frame.frameHeight)) + 12;

  return (
    <div className="relative mx-auto w-full max-w-[300px] md:mx-0" style={{ height }}>
      {frames.map((frame) => (
        <figure
          key={frame.photo.src}
          className="absolute bg-white shadow-[0_12px_24px_rgba(28,25,23,0.14)]"
          style={{
            width: frame.frameWidth,
            padding: `${topPad}px ${sidePad}px ${bottomPad}px`,
            left: frame.left,
            top: frame.top,
            zIndex: frame.z,
            transform: `rotate(${frame.rotate}deg)`,
          }}
        >
          <div
            className="relative overflow-hidden bg-[#e6e1d9]"
            style={{ aspectRatio: `${frame.photo.width} / ${frame.photo.height}` }}
          >
            <Image
              src={frame.photo.src}
              alt={frame.photo.alt}
              fill
              sizes={`${frame.inner}px`}
              className="object-contain"
            />
          </div>
        </figure>
      ))}
    </div>
  );
}
