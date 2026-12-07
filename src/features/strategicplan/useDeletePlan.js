import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiDeleteStrategicPlan } from "../../services/apiStrategicPlan";
import toast from "react-hot-toast";

const useDeletePlan = () => {
  const queryClient = useQueryClient();
  const { mutate: deleteStrategicPlanById, isPending } = useMutation({
    mutationFn: apiDeleteStrategicPlan,
    onSuccess: () => {
      queryClient.invalidateQueries({ active: true });
      toast.success("Successfully deleted");
    },
    onError: (err) => toast.error(err.message),
  });
  return { deleteStrategicPlanById, isPending };
};

export default useDeletePlan;
