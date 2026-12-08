import UseCaseCard, { type CardItem } from "./UseCaseCard";

const PREVIEW = 24;

export default function CardList({ items, showPhotos = false }: { items: CardItem[]; showPhotos?: boolean }) {
  const preview = items.slice(0, PREVIEW);
  const rest = items.slice(PREVIEW);
  return (
    <>
      <ul className="stack">
        {preview.map((item) => (
          <li key={item.slug}><UseCaseCard item={item} showPhotos={showPhotos} /></li>
        ))}
      </ul>
      {rest.length > 0 && (
        <details className="more-entries">
          <summary>Show all {items.length} use cases</summary>
          <ul className="stack">
            {rest.map((item) => (
              <li key={item.slug}><UseCaseCard item={item} showPhotos={showPhotos} /></li>
            ))}
          </ul>
        </details>
      )}
    </>
  );
}
