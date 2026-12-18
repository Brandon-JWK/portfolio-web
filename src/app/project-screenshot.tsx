"use client";

import Image from "next/image";
import { useId, useRef, type MouseEvent } from "react";
import type { ProjectImage } from "./projects";
import styles from "./project-screenshot.module.css";

type Props = {
  image: ProjectImage;
  title: string;
};

export default function ProjectScreenshot({ image, title }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLAnchorElement>(null);
  const label = useId();

  function openScreenshot(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.current?.showModal) return;
    event.preventDefault();
    dialog.current.showModal();
  }

  return (
    <figure className="preview">
      <div className="preview-screen">
        <Image src={image.src} width={image.width} height={image.height} alt={image.alt} unoptimized />
      </div>
      <figcaption>
        <span>{image.caption}</span>
        <a
          href={image.src}
          ref={opener}
          onClick={openScreenshot}
          aria-haspopup="dialog"
          aria-label={`Expand screenshot of ${title}`}
          className="inline-link"
        >
          Expand screenshot <span className="action-arrow" aria-hidden="true">⤢</span>
        </a>
      </figcaption>
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby={label}
        onClose={() => opener.current?.focus()}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className={styles.content}>
          <header>
            <h2 id={label}>{title}</h2>
            <button type="button" onClick={() => dialog.current?.close()}>Close</button>
          </header>
          <a href={image.src} className="inline-link">
            Open original image <span className="action-arrow" aria-hidden="true">↗</span>
          </a>
          <Image src={image.src} width={image.width} height={image.height} alt={image.alt} unoptimized />
        </div>
      </dialog>
    </figure>
  );
}
