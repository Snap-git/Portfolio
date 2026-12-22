import { ExternalImage } from './ExternalMedia';
import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, X, ZoomIn, ZoomOut } from 'lucide-react';

type Props = {
  src: string;
  alt: string;
  label?: string;
  close: () => void;
  step?: (by: number) => void;
};

export default function Viewer({ src, alt, label, close, step }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(false);
  useLayoutEffect(() => {
    const node = dialog.current!;
    node.showModal();
    return () => node.close();
  }, []);
  useLayoutEffect(() => setZoom(false), [src]);

  return (
    <dialog className="viewer" ref={dialog} aria-label={label ?? alt}
      onCancel={close} onKeyDown={event => {
        if (!zoom && event.key === 'ArrowLeft') step?.(-1);
        if (!zoom && event.key === 'ArrowRight') step?.(1);
      }}>
      <div>
        {step && <>
          <button type="button" aria-label="Previous image" onClick={() => step(-1)}><ArrowLeft /></button>
          <button type="button" aria-label="Next image" onClick={() => step(1)}><ArrowRight /></button>
        </>}
        <button type="button" aria-label={zoom ? 'Fit image' : 'Zoom in'} onClick={() => setZoom(!zoom)}>
          {zoom ? <ZoomOut /> : <ZoomIn />}
        </button>
        <button type="button" aria-label="Close enlarged image" onClick={close}><X /></button>
      </div>
      <div key={src} className="viewer-stage" data-zoom={zoom} tabIndex={0}
        onClick={e => { if (e.target === e.currentTarget) close(); }}>
        <ExternalImage key={src} src={src} alt={alt} onClick={() => setZoom(!zoom)} />
      </div>
    </dialog>
  );
}
