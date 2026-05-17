interface Props {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
}

export function PageHero({ eyebrow, title, description }: Props) {
  return (
    <section className="page-hero">
      <div className="container">
        <span className="page-hero__eyebrow">{eyebrow}</span>
        <h1 className="page-hero__title">{title}</h1>
        {description && <p className="page-hero__description">{description}</p>}
      </div>
    </section>
  );
}
