import { useQuery, useQueryClient } from "@tanstack/react-query";
import { apiFetchStrategicPlan } from "../../services/apiStrategicPlan";
import { useSearchParams } from "react-router-dom";
import { PAGE_SIZE } from "../../utils/constant";

const useStrategicPlan = () => {
  const queryClient = useQueryClient();
  const [searchParam] = useSearchParams();
  const academicYear = searchParam.get("Academic Year");
  const kra = searchParam.get("KRA");

  const filter =
    !academicYear || academicYear === "All"
      ? null
      : {
          field: "academicYear", // Supabase column
          value: academicYear,
        };

  const sortBy =
    !kra || kra === "all"
      ? null
      : {
          field: "kra", // Supabase column
          value: kra,
        };

  const pagination = !searchParam.get("page")
    ? 1
    : Number(searchParam.get("page"));

  const { data, isLoading, error } = useQuery({
    queryKey: ["strategic-plan", pagination, filter, sortBy],
    queryFn: () => apiFetchStrategicPlan({ filter, pagination, sortBy }),
  });

  const strategicPlanData = data?.data || [];
  const count = data?.count || 0;

  //prefetching
  const pageCount = Math.ceil(count / PAGE_SIZE);
  if (pagination < pageCount)
    queryClient.prefetchQuery({
      queryKey: ["bookingUdemyVersion", pagination + 1, filter, sortBy],
      queryFn: () =>
        apiFetchStrategicPlan({ pagination: pagination + 1, filter, sortBy }),
    });

  if (pagination > 1)
    queryClient.prefetchQuery({
      queryKey: ["bookingUdemyVersion", pagination - 1, filter, sortBy],
      queryFn: () =>
        apiFetchStrategicPlan({ pagination: pagination - 1, filter, sortBy }),
    });

  return { strategicPlanData, isLoading, error, count };
};

export default useStrategicPlan;
