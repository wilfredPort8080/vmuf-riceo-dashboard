import { useMemo } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import styled from "styled-components";
import Heading from "../../ui/Heading";

const StyledBarChart = styled.div`
  margin-top: 1rem;
  grid-row: 2/6;
  grid-column: 1/4;

  display: flex;
  flex-direction: column;
  align-items: center;
`;

const DashboardBarChart = ({ filteredData }) => {
  const kraData = useMemo(() => {
    return Object.values(
      filteredData.reduce((acc, item) => {
        if (!acc[item.kra]) {
          acc[item.kra] = {
            name: item.kra,
            actual: 0,
            target: 0,
          };
        }

        acc[item.kra].actual += Number(item.actual || 0);
        acc[item.kra].target += Number(item.target || 0);

        return acc;
      }, {}),
    );
  }, [filteredData]);

  return (
    <StyledBarChart>
      <Heading as="h3">Key Result Area</Heading>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={kraData}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="name" tick={{ fontSize: 12 }} />

          <YAxis />

          <Tooltip formatter={(value) => [value.toLocaleString()]} />

          <Legend />

          <Bar
            dataKey="actual"
            name="Actual"
            fill="#8884d8"
            radius={[5, 5, 0, 0]}
            animationDuration={3500}
            animationEasing="ease-out"
          />

          <Bar
            dataKey="target"
            name="Target"
            fill="#82ca9d"
            radius={[5, 5, 0, 0]}
            animationDuration={3500}
            animationEasing="ease-out"
          />
        </BarChart>
      </ResponsiveContainer>
    </StyledBarChart>
  );
};

export default DashboardBarChart;
