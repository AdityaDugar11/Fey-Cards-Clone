import React from "react";
import Image from "next/image";

export default function Page() {
  return (
    <div className="relative min-h-screen">
      <div className="h-120 w-96 relative">
        <Image
          width={1000}
          height={1000}
          src="/main.webp"
          alt="hero main image"
          className="absolute inset-y-0 left-0 h-120 w-40 object-contain"
        />
        <div className="group absolute -bottom-2 z-20 h-120 w-40">
          <Image
            width={1000}
            height={1000}
            src="/1.webp"
            alt="thumbnail"
            className="absolute inset-0 h-full w-full aspect-9/16 object-contain left-[32px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          />
          <Image
            width={1000}
            height={1000}
            src="/idle.webp"
            alt="thumbnail"
            className="absolute inset-0 h-full w-full aspect-9/16 object-contain left-[32px] opacity-100 group-hover:opacity-0 transition-opacity duration-500"
          />
        </div>
        <div className="group absolute -bottom-2 z-20 h-120 w-40">
          <Image
            width={1000}
            height={1000}
            src="/2.webp"
            alt="thumbnail"
            className="absolute inset-0 h-full w-full aspect-9/16 object-contain left-[32px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          />
          <Image
            width={1000}
            height={1000}
            src="/idle.webp"
            alt="thumbnail"
            className="absolute inset-0 h-full w-full aspect-9/16 object-contain left-[32px] opacity-100 group-hover:opacity-0 transition-opacity duration-500"
          />
        </div>
        <div className="group absolute -bottom-2 z-20 h-120 w-40">
          <Image
            width={1000}
            height={1000}
            src="/3.webp"
            alt="thumbnail"
            className="absolute inset-0 h-full w-full aspect-9/16 object-contain left-[32px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          />
          <Image
            width={1000}
            height={1000}
            src="/idle.webp"
            alt="thumbnail"
            className="absolute inset-0 h-full w-full aspect-9/16 object-contain left-[32px] opacity-100 group-hover:opacity-0 transition-opacity duration-500"
          />
        </div>
        <div className="group absolute -bottom-2 z-20 h-120 w-40">
          <Image
            width={1000}
            height={1000}
            src="/4.webp"
            alt="thumbnail"
            className="absolute inset-0 h-full w-full aspect-9/16 object-contain left-[32px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          />
          <Image
            width={1000}
            height={1000}
            src="/idle.webp"
            alt="thumbnail"
            className="absolute inset-0 h-full w-full aspect-9/16 object-contain left-[32px] opacity-100 group-hover:opacity-0 transition-opacity duration-500"
          />
        </div>
        <div className="group absolute -bottom-2 z-20 h-120 w-40">
          <Image
            width={1000}
            height={1000}
            src="/5.webp"
            alt="thumbnail"
            className="absolute inset-0 h-full w-full aspect-9/16 object-contain left-[32px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          />
          <Image
            width={1000}
            height={1000}
            src="/idle.webp"
            alt="thumbnail"
            className="absolute inset-0 h-full w-full aspect-9/16 object-contain left-[32px] opacity-100 group-hover:opacity-0 transition-opacity duration-500"
          />
        </div>
      </div>
    </div>
  );
}
