export function Card({ name, img }) {
  return (
    <figure className="card glass">
      {img ? <img src={img} alt={name} /> : <div className="slot">Photo coming soon</div>}
      <figcaption>{name}</figcaption>
    </figure>
  );
}

// Continuous horizontal scroll: the list is doubled for a seamless loop
export function Marquee({ items }) {
  return (
    <div className="marquee-wrap">
      <div className="marquee">
        {[...items, ...items].map((item, i) => (
          <div key={i} aria-hidden={i >= items.length}><Card {...item} /></div>
        ))}
      </div>
    </div>
  );
}

export function Grid({ items }) {
  return <div className="grid">{items.map((item) => <Card key={item.name} {...item} />)}</div>;
}
