import type { SpecTable as SpecTableData } from '@/data/products';

interface Props {
  data: SpecTableData;
}

export function SpecTable({ data }: Props) {
  return (
    <div className="spec-table-wrap">
      <table className="spec-table">
        <thead>
          <tr>
            {data.columns.map((c) => (
              <th key={c.key} scope="col">{c.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.rows.map((row) => (
            <tr key={row.model}>
              <th scope="row">{row.model}</th>
              {data.columns.slice(1).map((c) => (
                <td key={c.key}>{row.values[c.key] ?? '—'}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {data.footnote && <p className="spec-table__footnote">{data.footnote}</p>}
    </div>
  );
}
