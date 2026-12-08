import { useRef } from "react";
import { useDimensions } from "./use-dimensions";
import { data } from "./data";
import * as d3 from "d3";

const margin = { top: 8, right: 50, bottom: 30, left: 90 };

export const Barplot = ({ width, height }) => {
  if(!width || !height)return null;
  const yearData = data
    .filter((d) => d.year === 2024 && d.country != "World")
    .sort((a, b) => b.primary_energy - a.primary_energy)
    .slice(0, 10);

  const xScale = d3
    .scaleLinear()
    .domain([0, d3.max(yearData, (d) => d.primary_energy)])
    .range([margin.left, width - margin.right])
    .nice();

  const yScale = d3
    .scaleBand()
    .domain(
      [...yearData]
        .sort((a, b) => b.primary_energy - a.primary_energy)
        .map((d) => d.country),
    )
    .range([margin.top, height - margin.bottom])
    .padding(0.2);

  return (
    <svg width={width} height={height}>
     
      {xScale.ticks(6).map((tick) => (
        <line
          key={tick}
          x1={xScale(tick)}
          x2={xScale(tick)}
          y1={margin.top}
          y2={height - margin.bottom}
          className="gm-grid"
        />
      ))}
      {yearData.map((d) => (
        <rect
          key={d.country}
          x={xScale(0)}
          y={yScale(d.country)}
          width={xScale(d.primary_energy) - xScale(0)}
          height={yScale.bandwidth()}
          rx={yScale.bandwidth()/2}
          className="gm-bar"
        />
      ))}
      {/* nomes dos países*/}
      {yearData.map((d) => (
        <text
          key={d.country}
          x={xScale(0) - 6}
          y={yScale(d.country) + yScale.bandwidth() / 2}
          dominantBaseline="middle"
          textAnchor="end"
          className="gm-label"          
        >
          {d.country}
        </text>
      ))}
      {/* valores */}
      {yearData.map((d) => (
        <text
          key={d.country + "-value"}
          x={xScale(d.primary_energy) + 6}
          y={yScale(d.country) + yScale.bandwidth() / 2}
          dominantBaseline="middle"
          textAnchor="start"
          className="gm-value"         
        >
          {d3.format(",.0f")(d.primary_energy)}
        </text>
      ))}
      {xScale.ticks(7).map((tick) => (
        <g
          key={tick}
          transform={`translate(${xScale(tick)},${height - margin.bottom})`}
        >
          <line 
            y2={6}
            className="gm-axis"
          />
          <text
            y={20}
            textAnchor="middle"
            className="gm-tick"
          >
            {d3.format("~s")(tick)}
          </text>
        </g>
      ))}
    </svg>
  );
};

export const ResponsiveBarplot = (props) => {
  const chartRef = useRef(null);
  const chartSize = useDimensions(chartRef);
  return (
    <div ref={chartRef} style={{ height: "100%" }}>
      <Barplot width={chartSize.width} height={chartSize.height} {...props} />
    </div>
  );
};
