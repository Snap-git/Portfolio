import { useState, type ImgHTMLAttributes } from 'react';

export function ExternalImage({ interactive, ...props }: ImgHTMLAttributes<HTMLImageElement> & { interactive?: boolean }) {
  const [failed, setFailed] = useState(false);
  return <>
    <img {...props} hidden={failed} onError={() => setFailed(true)} />
    {failed && (interactive
      ? <span className="media-link">{props.alt} ↗</span>
      : <a className="media-link" href={props.src} target="_blank" rel="noopener noreferrer">{props.alt} ↗</a>)}
  </>;
}

export function Embed({ title, src }: { title: string; src: string }) {
  const [active, setActive] = useState(false);
  return <div className="embed">
    {active ? <iframe title={title} src={src} allowFullScreen />
      : <button type="button" onClick={() => setActive(true)}>Load {title}</button>}
    <a href={src} target="_blank" rel="noopener noreferrer">Open in new tab ↗</a>
  </div>;
}
