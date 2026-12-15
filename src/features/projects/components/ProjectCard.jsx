import { Link } from 'react-router-dom';
import Icon from '@/shared/components/ui/Icon.jsx';
import PriceList from '@/shared/components/ui/PriceList.jsx';

export default function ProjectCard({ project }) {
  return (
    <Link to={`/projects/${project.id}`} className="card group block overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-aqua/40">
      <div className="relative aspect-[16/9] bg-gradient-to-br from-aqua/30 via-iris/25 to-sun/25">
        {project.cover ? <img src={project.cover} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" /> : <Icon name="image" size={34} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white/40" />}
        <span className="absolute left-4 top-4 rounded-full bg-ink-950/80 px-3 py-1 text-xs font-bold">{project.yearCompleted}</span>
      </div>
      <div className="p-5">
        <h3 className="text-xl font-extrabold uppercase leading-tight">{project.title}</h3>
        <p className="mt-2 text-sm text-mist">{project.summary}</p>
        <div className="mt-4 flex items-center justify-between gap-3">
          <PriceList cost={project.cost} />
          <Icon name="arrowUpRight" className="text-aqua transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </Link>
  );
}
