import * as d3 from "d3";
import { useDimensions } from "./use-dimensions";
import { useRef } from "react";
import { data } from "./data";
import { SOURCES } from "./sources";
import { useState} from "react";

export const DonutChart = ({ width, height, country = "World" }) => {
  const [active, setActive] = useState(null);
  if (!width || !height) return null;

  //1.Dados
  const rows = data.filter((d) => d.country === country);
  const last = rows[rows.length - 1];
  const items = SOURCES.map((s) => ({ ...s, value: last[s.key] }));
  //2.Geometria
  const radius = Math.min(width, height) / 2 - 8;
  const innerRadius = radius * 0.6;

  //3.Geradores
  const pie = d3
    .pie()
    .value((d) => d.value)
    .sort((a,b)=> b.value - a.value);

  const arc = d3.arc().innerRadius(innerRadius).outerRadius(radius);
  const arcHover = d3.arc().innerRadius(innerRadius).outerRadius(radius+6);
  const slices = pie(items);


  
  const total = d3.sum(items, (d)=>d.value)
  const current = items.find((d)=> d.key===active);
  


  return (
    <svg width={width} height={height}>
      <g transform={`translate(${width / 2},${height / 2})`}>
        {slices.map((s) => (
          <path className="gm-donut-slice"
              key={s.data.key} 
              d={(active === s.data.key ? arcHover : arc)(s)} 
              fill={s.data.color}
              opacity={active&&active!==s.data.key? 0.35:1}
              onMouseEnter={()=> setActive(s.data.key)}
              onMouseLeave={()=> setActive(null)}
              
              />
        ))}
        {/*texto central*/}
        <text y={-4} className="gm-donut-year" textAnchor="middle">
          {current? current.label : last.year}
        </text>
        <text className="gm-tick" textAnchor="middle" y={14}>
        {current
        ? `${d3.format(",.0f")(current.value)} TWh . ${d3.format(".0%")(current.value/total)}`
        : `${d3.format(",.0f")(total)}TWh`}
        </text>
      </g>
    </svg>
  );
};

export const ResponsiveDonutChart = (props) => {
  const chartRef = useRef(null);
  const chartSize = useDimensions(chartRef);

  return (
    <div className="gm-line-wrap">
      <div ref={chartRef} className="gm-line-area">
        <DonutChart
          width={chartSize.width}
          height={chartSize.height}
          {...props}
        />
      </div>
    </div>
  );
};
