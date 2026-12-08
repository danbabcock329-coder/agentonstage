import Icon, { categoryIcon } from "./Icons";
import { categoryGel } from "@/lib/visual";

export type CardItem = {
  title: string;
  slug: string;
  category: string;
  categoryHref: string;
  tools: string[];
  difficulty: string;
  summary: string;
  labels?: string[];
  tested_on_rig?: string;
  rig_photos?: { src: string; alt: string }[];
  protocols: string[];
  ports: string[];
};

function gearTools(item: CardItem) {
  const protocols = new Set(item.protocols.map((name) => name.toLowerCase()));
  return item.tools.filter((tool) => !protocols.has(tool.toLowerCase()));
}

export default function UseCaseCard({ item, showPhotos = false }: { item: CardItem; showPhotos?: boolean }) {
  const photos = showPhotos ? (item.rig_photos || []).slice(0, 3) : [];
  const gear = gearTools(item).slice(0, 3);
  const extra = Math.max(0, gearTools(item).length - gear.length);
  return (
    <article className={photos.length ? "card wide" : "card"} data-gel={categoryGel(item.category)}>
      <div className="card-top">
        <span className="gear"><Icon name={categoryIcon(item.category)} /></span>
        <span className="tag">{item.category}</span>
        <span className="tag">{item.difficulty}</span>
        {item.tested_on_rig && <span className="tag tested-badge">Tested on a real rig</span>}
        {(item.labels || []).map((label) => (
          <span className={`tag label ${label === "Experimental" ? "experimental" : "commercial"}`} key={label}>{label}</span>
        ))}
      </div>
      <h3 className="card-title"><a href={`/use-cases/${item.slug}`}>{item.title}</a></h3>
      <p className="summary">{item.summary}</p>
      <div className="chips">
        {item.protocols.slice(0, 3).map((name) => <span className="tag proto" key={name}>{name}</span>)}
        {item.ports.slice(0, 2).map((port) => <span className="tag port" key={port}>:{port}</span>)}
        {gear.map((tool) => <span className="tag" key={tool}>{tool}</span>)}
        {extra > 0 && <span className="tag">+{extra}</span>}
      </div>
      {photos.length > 0 && (
        <div className="gallery">
          {photos.map((photo) => <img key={photo.src} src={photo.src} alt={photo.alt} loading="lazy" />)}
        </div>
      )}
    </article>
  );
}
