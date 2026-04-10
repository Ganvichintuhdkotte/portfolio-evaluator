import React from "react";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from "recharts";

const CustomRadarChart = ({ scores }) => {
  const data = [
    { subject: "Activity", value: scores.activity },
    { subject: "Diversity", value: scores.diversity },
    { subject: "Community", value: scores.community },
  ];

  return (
    <RadarChart outerRadius={90} width={400} height={300} data={data}>
      <PolarGrid />
      <PolarAngleAxis dataKey="subject" />
      <PolarRadiusAxis />
      <Radar dataKey="value" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
    </RadarChart>
  );
};

export default CustomRadarChart;