import { useEffect, useState } from "react";
import { scaleBand, scaleLinear, scaleOrdinal, max, sum } from "d3";

const defaultWidth = 600;
const height = 600;
const margin = { top: 20, right: 70, bottom: 30, left: 120 };
const defaultInnerWidth = defaultWidth - margin.left - margin.right;
const innerHeight = height - margin.top - margin.bottom;

function Barplot({ data }) {
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth <= 480 : false
  );

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 480);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const innerWidth = isMobile ? 200 : defaultInnerWidth;
  const width = innerWidth + margin.left + margin.right;

  const xMax = max(data, (d) => d.students) ?? 0;
  const totalStudents = sum(data, (d) => d.students) ?? 0;
  const regions = Array.from(new Set(data.map((d) => d.region ?? "Unknown")));
  const regionTotals = data.reduce((acc, d) => {
    const region = d.region ?? "Unknown";
    acc[region] = (acc[region] ?? 0) + d.students;
    return acc;
  }, {});
  const colorScale = scaleOrdinal()
    .domain(regions)
    .range(["#b52020", "#271f6b", "#ffb115", "#3f854e", "#0ea5e9", "#db2777"]);
  const legendHeight = regions.length * 26;

  const xScale = scaleLinear()
    .domain([0, xMax])
    .range([0, innerWidth]);

  const yScale = scaleBand()
    .domain(data.map((d) => d.country))
    .range([legendHeight + 30, innerHeight])
    .padding(0.3);

  return (
    <svg width={width} height={height}>
        
      <g transform={`translate(${margin.left},${margin.top - 30})`}>
       
        <g>
          {regions.map((region, i) => {
            const regionTotal = regionTotals[region] ?? 0;
            const regionPercent = totalStudents ? (regionTotal * 100) / totalStudents : 0;
            return (
              <g key={region} transform={`translate(0, ${22 + i * 26})`}>
                <rect width={14} height={14} fill={colorScale(region)} />
                <text x={18} y={12} fontSize={12} fill="#000000">
                  {region} ({regionPercent.toFixed(0)}%)
                </text>
              </g>
            );
          })}
        </g>

        <rect
          x={0 - margin.left}
          y={legendHeight + 25}
          width={width}
          height={innerHeight - (legendHeight + 25)}
          fill="#eeeeee"
          opacity={0.6}
          className="chart-bg"
        />

        {data.map((d) => {
          const y = yScale(d.country);
          if (y === undefined) return null;

          const region = d.region ?? "Unknown";
          const percent = totalStudents ? (d.students * 100) / totalStudents : 0;

          return (
            <g key={d.country} className="bar-chart">
              <rect
                x={0}
                y={y}
                width={xScale(d.students)}
                height={yScale.bandwidth()}
                fill={colorScale(region)}
              />
              <text
                x={-10}
                y={y + yScale.bandwidth() / 2}
                textAnchor="end"
                dominantBaseline="middle"
                fontSize={12}
                fill="#000000"
                fontWeight={500}
              >
                {d.country}
              </text>
              <text
                x={xScale(d.students) + 5}
                y={y + yScale.bandwidth() / 2 + 1}
                dominantBaseline="middle"
                fontSize={12}
                fill="#828282"
              >
                {d.students} ({percent.toFixed(0)}%)
              </text>
            </g>
          );
        })}
        <text x={0} y={innerHeight + 20} fontSize={14} fill="#000000" fontWeight={500}>
          Total: {totalStudents} students
        </text>
      </g>
    </svg>
  );
}

export default Barplot;