import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiCreateUpdateStrategicPlan } from "../../services/apiStrategicPlan";
import toast from "react-hot-toast";

const useCreatePlan = () => {
  const queryClient = useQueryClient();

  const { mutate: createPlan, isPending } = useMutation({
    mutationFn: (data) => apiCreateUpdateStrategicPlan(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ active: true });
      toast.success("Successfully Created new Strategic Plan");
    },
    onError: (err) => toast.error(err.message),
  });

  return { createPlan, isPending };
};

export default useCreatePlan;
