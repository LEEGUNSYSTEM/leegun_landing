interface Props {
  tag: string;
  title: React.ReactNode;
  description?: React.ReactNode;
}

export function SectionHeader({ tag, title, description }: Props) {
  return (
    <div className="section-header">
      <span className="section-tag">{tag}</span>
      <h2 className="section-title">{title}</h2>
      {description && <p className="section-desc">{description}</p>}
    </div>
  );
}
