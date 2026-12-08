import { useMemo } from "react";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import styled from "styled-components";
import Heading from "../../ui/Heading";

const StyledLineChart = styled.div`
  grid-row: 6/10;
  grid-column: 1/5;

  margin-top: 1rem;

  display: flex;
  flex-direction: column;
  align-items: center;
`;

const DashboardLineChart = ({ filteredData, academicYear }) => {
  const trendData = useMemo(() => {
    return Object.values(
      filteredData.reduce((acc, item) => {
        if (!acc[item.academicYear]) {
          acc[item.academicYear] = {
            year: item.academicYear,
            target: 0,
            actual: 0,
          };
        }

        acc[item.academicYear].target += item.target;
        acc[item.academicYear].actual += item.actual;

        return acc;
      }, {}),
    );
  }, [filteredData]);

  console.log(academicYear);

  return (
    <StyledLineChart>
      <Heading as="h3">{academicYear} Academic Year</Heading>
      <ResponsiveContainer width="100%" height={350}>
        <LineChart key={JSON.stringify(trendData)} data={trendData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="year" />
          <YAxis />
          <Tooltip />
          <Legend />

          <Line
            type="monotone"
            dataKey="target"
            stroke="#3b82f6"
            strokeWidth={4}
            dot={{ r: 5 }}
            activeDot={{ r: 8 }}
            animationDuration={5500}
          />

          <Line
            type="monotone"
            dataKey="actual"
            stroke="#10b981"
            strokeWidth={4}
            dot={{ r: 5 }}
            activeDot={{ r: 8 }}
            animationDuration={5500}
          />
        </LineChart>
      </ResponsiveContainer>
    </StyledLineChart>
  );
};

export default DashboardLineChart;
