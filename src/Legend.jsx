import { SOURCES } from "./sources";

export const Legend = () => (
  <ul className="gm-chips gm-legend dash-legend" aria-label="Energy Sources">
    {SOURCES.map((s) => (
      <li key={s.key} className="gm-chip">
        <span
          className="gm-dot"
          style={{ background: s.color }}
          aria-hidden="true"
        />
        {s.label}
      </li>
    ))}
  </ul>
)
