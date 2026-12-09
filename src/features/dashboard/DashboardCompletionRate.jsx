import { RadialBar, RadialBarChart, ResponsiveContainer } from "recharts";
import styled from "styled-components";

const StyledCompletionRate = styled.div`
  grid-column: 4/5;
  grid-row: 3/6;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const DashboardCompletionRate = ({ completionRate }) => {
  const completionData = [
    {
      name: "Completion",
      value: Number(completionRate),
      fill: "#22c55e",
    },
  ];

  return (
    <StyledCompletionRate>
      <ResponsiveContainer width="100%" height={300}>
        <RadialBarChart
          key={completionRate}
          data={completionData}
          innerRadius="70%"
          outerRadius="100%"
          startAngle={180}
          endAngle={0}
          barSize={20}
        >
          <RadialBar
            dataKey="value"
            cornerRadius={10}
            background
            animationDuration={3500}
            animationEasing="ease-out"
          />
          <text
            x="50%"
            y="50%"
            textAnchor="middle"
            dominantBaseline="middle"
            fill="var(--color-grey-900)"
          >
            {Number.isNaN(Number(completionRate))
              ? 0
              : completionRate > 100
                ? 100
                : completionRate}
            %
          </text>

          <text
            x="50%"
            y="62%"
            textAnchor="middle"
            dominantBaseline="middle"
            fill="var(--color-grey-900)"
          >
            Completion Rate
          </text>
        </RadialBarChart>
      </ResponsiveContainer>
    </StyledCompletionRate>
  );
};

export default DashboardCompletionRate;
