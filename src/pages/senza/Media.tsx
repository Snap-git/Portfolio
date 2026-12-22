import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { manifest, source, type Asset } from './manifest';

function Frame({ id }: { id: Asset }) {
  const { width, height, alt } = manifest[id];
  return (
    <img className="sz-frame" data-media={id} src={source(id)} alt={alt}
      width={width} height={height} loading={id === 'hero' ? 'eager' : 'lazy'}
      fetchPriority={id === 'hero' ? 'high' : 'auto'} decoding="async" />
  );
}

export default function Media({ ids, caption }: { ids: Asset[]; caption?: string }) {
  const [index, setIndex] = useState(0);
  const id = ids[index];
  const note = caption;
  const move = (step: number) => setIndex(i => (i + step + ids.length) % ids.length);
  return (
    <figure aria-label={manifest[ids[0]].label}>
      <Frame key={id} id={id}/>
      {(ids.length > 1 || note) && <figcaption>
        <div aria-live="polite" aria-atomic="true">
          {ids.length > 1 && <small>{index + 1} / {ids.length}　{manifest[id].label}</small>}
          {note && <p>{note}</p>}
        </div>
        {ids.length > 1 && <div className="sz-controls">
          <button aria-label="Previous view" onClick={() => move(-1)}><ArrowLeft aria-hidden/></button>
          <button aria-label="Next view" onClick={() => move(1)}><ArrowRight aria-hidden/></button>
        </div>}
      </figcaption>}
    </figure>
  );
}
