import { mockData } from "../../data/mockData";

import Loader from "../../ui/Loader";
import MenuCompound from "../../ui/MenuCompound";
import TableCompound from "../../ui/TableCompound";
import AddStrategicPlan from "./AddStrategicPlan";
import StrategicPlanRow from "./StrategicPlanRow";
import useStrategicPlan from "./useStrategicPlan";
import Pagination from "../../ui/Pagination";

const StrategicPlanTable = () => {
  const data = mockData; // Replace with your actual data source

  const { strategicPlanData, isLoading, count } = useStrategicPlan();

  // const [searchParams] = useSearchParams();

  // const academicYearFilter = searchParams.get("Academic Year") || "All";

  // const kraFilter = searchParams.get("KRA") || "all";

  if (isLoading) return <Loader />;

  // let filteredData = strategicPlanData;

  // // Academic Year Filter
  // if (academicYearFilter !== "All") {
  //   filteredData = filteredData.filter(
  //     (item) => item.academicYear === academicYearFilter,
  //   );
  // }

  // // KRA Filter
  // if (kraFilter !== "all") {
  //   filteredData = filteredData.filter((item) => item.kra === kraFilter);
  // }

  return (
    <MenuCompound>
      <TableCompound $columns={"2fr 1fr 3.2fr 1fr 1fr 3.2fr .8fr"}>
        <TableCompound.Header>
          <div>Academic Year</div>
          <div>KRA</div>
          <div>KPIs</div>
          <div>Target</div>
          <div>Actual</div>
          <div>Status/Actions Taken</div>
          <div>
            <AddStrategicPlan />
          </div>
        </TableCompound.Header>

        <TableCompound.Body
          resourData={strategicPlanData}
          render={(item) => <StrategicPlanRow plan={item} key={item.id} />}
        />

        <TableCompound.Footer>
          <Pagination numResult={count} />
        </TableCompound.Footer>
      </TableCompound>
    </MenuCompound>
  );
};

export default StrategicPlanTable;
