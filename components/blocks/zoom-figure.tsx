"use client";

import { assetPath } from "@/lib/asset-path";

import Image from "next/image";
import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

/** 클릭하면 원본 크기로 확대되는 이미지. <dialog>를 써서 Esc와 포커스 이동을 브라우저에 맡깁니다. */
export function ZoomFigure({
  src,
  alt,
  width,
  height,
  caption,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const close = (e: MouseEvent) => {
      if (e.target === d) d.close();
    };
    d.addEventListener("click", close);
    return () => d.removeEventListener("click", close);
  }, []);

  return (
    <figure className="my-8">
      <button
        type="button"
        onClick={() => ref.current?.showModal()}
        className="block w-full cursor-zoom-in border border-line"
        aria-label={`Enlarge image: ${alt}`}
      >
        <Image src={assetPath(src)} alt={alt} width={width} height={height} className="h-auto w-full" sizes="(min-width: 1024px) 760px, 100vw" />
      </button>
      {caption && <figcaption className="mt-2 text-sm leading-6 text-muted">{caption}</figcaption>}

      <dialog
        ref={ref}
        className="m-auto max-h-[92vh] max-w-[92vw] bg-transparent p-0 backdrop:bg-black/80"
        aria-label={alt}
      >
        <button
          type="button"
          onClick={() => ref.current?.close()}
          className="absolute right-2 top-2 inline-flex h-8 w-8 items-center justify-center bg-black/60 text-white"
          aria-label="Close"
        >
          <X size={16} strokeWidth={1.5} />
        </button>
        <Image src={assetPath(src)} alt={alt} width={width} height={height} className="h-auto max-h-[92vh] w-auto" />
      </dialog>
    </figure>
  );
}
