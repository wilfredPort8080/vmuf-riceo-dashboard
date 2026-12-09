import { useQuery } from "@tanstack/react-query";
import { apiFetchDashboard } from "../../services/apiDashboard";

const useDashboard = () => {
  const {
    data: strategicPlanData,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["dashboard"],
    queryFn: apiFetchDashboard,
  });

  return { strategicPlanData, isLoading, error };
};

export default useDashboard;
