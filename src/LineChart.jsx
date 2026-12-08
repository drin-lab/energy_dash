import * as d3 from "d3";
import { useRef, useState } from "react";
import { data } from "./data";
import { useDimensions } from "./use-dimensions";
import { SOURCES as ALL_SOURCES } from "./sources";
const LINE_KEYS = ["hydro", "wind", "solar", "biofuel", "other_renewable"];
const SOURCES = ALL_SOURCES.filter((s) => LINE_KEYS.includes(s.key));
const margin = { top: 8, right: 30, bottom: 30, left: 30 };

export const LineChart = ({ width, height, country = "World" }) => {
  const [hover, setHover] = useState(null);
  if (!width || !height) return null;
  const series = data.filter((d) => d.country === country);
  const xScale = d3
    .scaleLinear()
    .domain(d3.extent(series, (d) => d.year))
    .range([margin.left, width - margin.right]);
  const yMax = d3.max(series, (d) => d3.max(SOURCES, (s) => d[s.key]));
  const yScale = d3
    .scaleLinear()
    .domain([0, yMax])
    .range([height - margin.bottom, margin.top])
    .nice();
  //gerador que recebe a chave da fonte
  const lineFor = (key) =>
    d3
      .line()
      .x((d) => xScale(d.year))
      .y((d) => yScale(d[key]))
      .curve(d3.curveMonotoneX);
   
   const handleMove = (event)=> {
     const[mx, my] = d3.pointer(event);

     // ano mais próximo do cursor
     const point = d3.least(series, (d)=>Math.abs(xScale(d.year) - mx));
     if(!point) return;

     // fonte cuja linha está mais perto, na vertical
     const source = d3.least(SOURCES, (s) => Math.abs(yScale(point[s.key])-my));

     setHover({year: point.year, key: source.key})
     
   }

   const hoverPoint = hover && series.find((d)=>d.year ===hover.year);
   const hoverSource = hover && SOURCES.find((s)=>s.key ===hover.key);
   //posição horizontal do tooltip
   const hoverX = hover ? xScale(hover.year):0;
   const flip = hoverX > width /2;


 


  return (
  <div style={{position:"relative"}}>
    <svg width={width} height={height}>
      {/*eixo y + grade*/}
      {yScale.ticks(5).map((t) => (
        <g key={t}>
          <line
            className="gm-grid"
            x1={margin.left}
            x2={width - margin.right}
            y1={yScale(t)}
            y2={yScale(t)}
          />
          <text
            className="gm-tick"
            x={margin.left - 8}
            y={yScale(t)}
            textAnchor="end"
            dominantBaseline="middle"
          >
            {d3.format("~s")(t)}
          </text>
        </g>
      ))}
      {/*eixo x*/}
      {xScale.ticks(6).map((t) => (
        <text
          className="gm-tick"
          key={t}
          x={xScale(t)}
          y={height - margin.bottom + 18}
          textAnchor="middle"
        >
          {t}
        </text>
      ))}
      {/*uma linha por fonte*/}
      {SOURCES.map((s) => (
        <path
          key={s.key}
          className="gm-line"
          d={lineFor(s.key)(series)}
          stroke={s.color}
          opacity={hover && hover.key !== s.key ? 0.25 : 1}
          style={{strokeWidth: hover?.key===s.key?3.5 :2}}
        />
      ))}
      {hoverPoint && (
      <g pointerEvents="none">
        <line
         x1={xScale(hover.year)}
         x2={xScale(hover.year)}
         y1={margin.top}
         y2={height-margin.bottom}
         stroke="currentColor"
         strokeDasharray="3 3"
         />
         <circle
         cx={xScale(hover.year)}
         cy={yScale(hoverPoint[hover.key])}
         r={4}
         fill={hoverSource.color}
         stroke="#fff"
         strokeWidth={1.5}
         />
    
      </g>   
      )}
      {/*área que captura o mouse: deve ser o último elemento */}        
      <rect
      x={margin.left}
      y={margin.top}
      width={Math.max(0, width- margin.left - margin.right)}
      height={Math.max(0, height - margin.top - margin.bottom)}
      fill="transparent"
      onMouseMove={handleMove}
      onMouseLeave={()=>setHover(null)}      
      />   
    
    </svg>
         {hoverPoint && (
        <div
          className="gm-tooltip gm-tooltip-compact"
          style={{
            top: margin.top,
            left: flip ? hoverX - 10 : hoverX + 10,
            transform: flip ? "translateX(-100%)" : "none",
          }}
        >
          <span className="gm-tt-name">{hover.year}</span>
      <div className="gm-tt-row">
        <span>
          <span className="gm-dot" style={{background: hoverSource.color}}/>{" "}
          {hoverSource.label}
        </span>
        <strong>{d3.format(",.0f")(hoverPoint[hover.key])}</strong>
      </div>  
        </div>
      )}
    </div>
  );
};
export const ResponsiveLineChart = (props) => {
  const chartRef = useRef(null);
  const chartSize = useDimensions(chartRef);
  return (
    <div className="gm-line-wrap">
      
      <div ref={chartRef} className="gm-line-area">
        <LineChart
          width={chartSize.width}
          height={chartSize.height}
          {...props}
        />
      </div>
    </div>
  );
};