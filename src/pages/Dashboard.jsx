import DashboardFilter from "../features/dashboard/DashboardFilter";
import Heading from "../ui/Heading";
import Row from "../ui/Row";

const Dashboard = () => {
  return (
    <>
      <Row type="horizontal">
        <div>
          <Heading as="h1">Research Dashboard</Heading>
          <Heading as="h6">
            Research,Innovation and Community Extension Office
          </Heading>
        </div>

        <DashboardFilter />
      </Row>
    </>
  );
};

export default Dashboard;
