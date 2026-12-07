import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiCreateUpdateStrategicPlan } from "../../services/apiStrategicPlan";
import toast from "react-hot-toast";

const useUpdatePlan = () => {
  const queryClient = useQueryClient();
  const { mutate: updatePlan, isPending } = useMutation({
    mutationFn: ({ dataRecieved, id }) =>
      apiCreateUpdateStrategicPlan(dataRecieved, id),
    onSuccess: () => {
      queryClient.invalidateQueries({ active: true });
      toast.success("Successfully Updated");
    },
    onError: (err) => toast.error(err.message),
  });

  return { updatePlan, isPending };
};

export default useUpdatePlan;
