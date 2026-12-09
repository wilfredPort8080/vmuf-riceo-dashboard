import { useSearchParams } from "react-router-dom";
import { MdDataUsage } from "react-icons/md";
import { VscOutput } from "react-icons/vsc";
import { BiTargetLock } from "react-icons/bi";
import { AiFillDatabase } from "react-icons/ai";
import { useMemo } from "react";
import styled from "styled-components";
import DashboardBox from "../../ui/Dashboardbox";
import DashboardBarChart from "./DashboardBarChart";
import DashboardCompletionRate from "./DashboardCompletionRate";
import DashboardLineChart from "./DashboardLineChart";
import Loader from "../../ui/Loader";
import useDashboard from "./useDashboard";

const StyledDashboardLayout = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(50px, 1fr));
  grid-template-rows: repeat(auto-fit, minmax(50px, 1fr));
  gap: 0.5rem;

  margin-top: 1rem;
`;

const DashboardLayout = () => {
  const { strategicPlanData, isLoading } = useDashboard();

  const [searchParams] = useSearchParams();

  const academicYear = searchParams.get("Academic Year") || "All";
  const kra = searchParams.get("KRA") || "All";

  const filteredData = useMemo(() => {
    let data = strategicPlanData;

    if (academicYear !== "All") {
      data = data?.filter((item) => item.academicYear === academicYear);
    }

    if (kra !== "All") {
      data = data?.filter((item) => item.kra === kra);
    }

    return data;
  }, [academicYear, kra, strategicPlanData]);

  if (isLoading) return <Loader />;

  console.log("KRA:", kra);
  console.log("Data Count:", strategicPlanData?.length);
  console.log("Filtered Count:", filteredData?.length);

  const totalPlan = filteredData.length;

  const totalTarget = filteredData.reduce((acc, cur) => acc + cur.target, 0);
  const totalActual = filteredData.reduce((acc, cur) => acc + cur.actual, 0);

  const completionRate = ((totalActual / totalTarget) * 100).toFixed(1);

  return (
    <>
      <StyledDashboardLayout>
        <DashboardBox>
          <AiFillDatabase />
          <p>Total Data: {totalPlan}</p>
        </DashboardBox>
        <DashboardBox>
          <BiTargetLock />
          <p>Total Target: {totalTarget}</p>
        </DashboardBox>
        <DashboardBox>
          <VscOutput />
          <p>Total Output: {totalActual}</p>
        </DashboardBox>
        <DashboardBox>
          <MdDataUsage />
          <p>
            Completion Rate:{" "}
            {Number.isNaN(Number(completionRate))
              ? 0
              : completionRate > 100
                ? 100
                : completionRate}
          </p>
        </DashboardBox>

        <DashboardBarChart filteredData={filteredData} />

        <DashboardCompletionRate completionRate={completionRate} />

        <DashboardLineChart
          filteredData={filteredData}
          academicYear={academicYear}
        />
      </StyledDashboardLayout>
    </>
  );
};

export default DashboardLayout;
