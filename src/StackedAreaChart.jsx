import * as d3 from "d3";
import { useRef, useState } from "react";
import { useDimensions } from "./use-dimensions";
import { data } from "./data";
import { SOURCES } from "./sources";
const margin = { top: 8, right: 20, bottom: 30, left: 30 };
export const StackedAreaChart = ({ width, height, country = "World" }) => {
  const [hover, setHover]=useState(null);
  if (!width || !height) return null;
  const series = data.filter((d) => d.country === country);
  const stackedSeries = 
  d3.stack()
  .keys(SOURCES.map((s) => s.key))
  .order(d3.stackOrderDescending)(series);
  const yMax = d3.max(stackedSeries, (layer) => d3.max(layer, (d) => d[1]));
  const xScale = d3
    .scaleLinear()
    .domain(d3.extent(series, (d) => d.year))
    .range([margin.left, width - margin.right]);
  const yScale = d3
    .scaleLinear()
    .domain([0, yMax])
    .range([height - margin.bottom, margin.top])
    .nice();
  const [xMin, xMax]=xScale.domain();
  const handleMove = (event)=>{
    const [mx, my]= d3.pointer(event);
    const year = Math.round(
      Math.min(xMax, Math.max(xMin, xScale.invert(mx))));
    
    const i = series.findIndex((d)=>d.year===year);
    if(i<0) return;
    const v = yScale.invert(my);
    const layer = stackedSeries.find(
      (l)=> v >=l[i][0] && v<l[i][1])
    
    setHover({year,key:layer? layer.key: null})
  }
  const area = d3
    .area()
    .x((d) => xScale(d.data.year))
    .y0((d) => yScale(d[0]))
    .y1((d) => yScale(d[1]))
    .curve(d3.curveMonotoneX);
  return (
    <svg width={width} height={height}>
      {/*eixo y + grade*/}
      {yScale.ticks(5).map((t) => (
        <g key={t}>
          <line
            className="gm-grid"
            x1={margin.left}
            y1={yScale(t)}
            x2={width - margin.right}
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
      {/*eixo x + grade*/}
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
      {/*uma área por fonte*/}
      {stackedSeries.map((layer, i) => (
        <path
          key={layer.key}
          d={area(layer)}
          fill={SOURCES[i].color}
          opacity={hover?.key && hover.key !== layer.key ? 0.35 :0.9}
          pointerEvents="none"
          className="gm-area"
        />
      ))}
    {hover && (()=>{
      const i = series.findIndex((d)=> d.year===hover.year);
      const layer = stackedSeries.find((l)=>l.key === hover.key);
      const total = d3.max(stackedSeries,(l)=>l[i][1]);
      const value = layer ? layer[i][1] - layer[i][0]:null;
      const src = layer && SOURCES.find((s)=> s.key === layer.key);
      return(    <>
      <line
        x1={xScale(hover.year)} x2={xScale(hover.year)}
        y1={margin.top} y2={height - margin.bottom}
        stroke="currentColor" strokeWidth={1} strokeDasharray="3 3"
        pointerEvents="none"
      />
      <text
        className="gm-hover-title"
        x={width - margin.right}
        y={-30}
        textAnchor="end"
        pointerEvents="none"
      >
        {src ? src.label : "Total"} · {hover.year}
      </text>
      <text
        className="gm-tick"
        x={width - margin.right}
        y={-14}
        textAnchor="end"
        pointerEvents="none"
      >
        {d3.format(",.0f")(value ?? total)} TWh
        {value != null && ` · ${d3.format(".0%")(value / total)}`}
      </text>
    </>
  );
})()}
<rect
  x={margin.left}
  y={margin.top}
  width={width - margin.left - margin.right}
  height={height - margin.top - margin.bottom}
  fill="transparent"
  onMouseMove={handleMove}
  onMouseLeave={() => setHover(null)}
/>
    
    </svg>
  );
};
export const ResponsiveStackedAreaChart = (props) => {
  const chartRef = useRef(null);
  const chartSize = useDimensions(chartRef);
  return (
    <div className="gm-line-wrap">
      <div ref={chartRef} className="gm-line-area">
        <StackedAreaChart
          width={chartSize.width}
          height={chartSize.height}
          {...props}
        />
      </div>
    </div>
  );
};


