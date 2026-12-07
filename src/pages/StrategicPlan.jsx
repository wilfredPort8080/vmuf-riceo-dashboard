import FilterOperation from "../features/strategicplan/FilterOperation";
import StrategicPlanTable from "../features/strategicplan/StrategicPlanTable";

import Heading from "../ui/Heading";
import Row from "../ui/Row";

const StrategicPlan = () => {
  return (
    <>
      <Row type="horizontal">
        <Heading as="h1">Strategic Plan</Heading>

        <FilterOperation />
      </Row>
      <StrategicPlanTable />
    </>
  );
};

export default StrategicPlan;
