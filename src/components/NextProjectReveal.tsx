import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { imageDimensionsFor } from '../utils/imageDimensions';

interface NextProjectProps {
  id: string;
  title: string;
  category: string;
  image: string;
  link: string;
  color?: string;
}

export default function NextProjectReveal({ title, category, image, link, color = "#ffffff" }: NextProjectProps) {
  return (
    <Link className="next-project" to={link}>
      <img onError={e => e.currentTarget.hidden = true} loading="lazy" decoding="async" src={image} alt="" {...imageDimensionsFor(image)} />
      <div>
        <span>Next Project</span>
        <h2 style={{ color }}>{title}</h2>
        <span>{category}</span>
      </div>
      <span className="next-action">Click to explore <ArrowUpRight aria-hidden /></span>
    </Link>
  );
}
