interface Props {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  visual?: React.ReactNode;
}

export function PageHero({ eyebrow, title, description, visual }: Props) {
  return (
    <section className="page-hero">
      <div className={`container ${visual ? 'page-hero__layout--split' : ''}`}>
        <div className="page-hero__text">
          <span className="page-hero__eyebrow">{eyebrow}</span>
          <h1 className="page-hero__title">{title}</h1>
          {description && <p className="page-hero__description">{description}</p>}
        </div>
        {visual && <div className="page-hero__visual">{visual}</div>}
      </div>
    </section>
  );
}
