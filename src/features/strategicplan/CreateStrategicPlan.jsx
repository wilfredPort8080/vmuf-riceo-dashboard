import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Textarea from "../../ui/Textarea";
import Button from "../../ui/Button";
import FormRow from "../../ui/FormRow";

import { useForm } from "react-hook-form";
import Options from "../../ui/Options";
import useCreatePlan from "./useCreatePlan";
import useUpdatePlan from "./useUpdatePlan";

const CreateStrategicPlan = ({ handleModal, planEdit = {} }) => {
  const { id: idEdit, ...editValue } = planEdit;
  const isEditSession = Boolean(idEdit);

  const { register, handleSubmit, reset, formState } = useForm({
    defaultValues: isEditSession ? editValue : {},
  });
  const { errors } = formState;
  const { createPlan, isPending: isCreating } = useCreatePlan();
  const { updatePlan, isPending: isEditing } = useUpdatePlan();

  const isWorking = isCreating || isEditing;
  const handleForm = (data) => {
    if (isEditSession) {
      updatePlan(
        { dataRecieved: { ...data }, id: idEdit },
        {
          onSuccess: () => {
            reset();
            handleModal?.();
          },
        },
      );
    } else {
      createPlan(
        { ...data },
        {
          onSuccess: () => {
            reset();
            handleModal?.();
          },
        },
      );
    }
  };

  return (
    <Form onSubmit={handleSubmit(handleForm)} type={"modal"}>
      <FormRow label={"Academic Year"} error={errors?.academicYear?.message}>
        <Options
          name="academicYear"
          register={register}
          options={[
            {
              value: "2023-2024",
              label: "2023-2024",
            },
            {
              value: "2024-2025",
              label: "2024-2025",
            },
            {
              value: "2025-2026",
              label: "2025-2026",
            },
            {
              value: "2026-2027",
              label: "2026-2027",
            },
          ]}
        />
      </FormRow>

      <FormRow label={"Key Result Area"} error={errors?.kra?.message}>
        <Options
          name="kra"
          register={register}
          options={[
            {
              value: "Capacity",
              label: "KRA 1.1: Capacity",
            },
            { value: "Dissemination", label: "KRA 1.2: Dissemination" },
            { value: "Copyrighted", label: "KRA 1.3: Copyrighted" },
            { value: "Publication", label: "KRA 1.4: Publication" },
            { value: "Linkages", label: "KRA 1.5: Linkages" },
          ]}
        />
      </FormRow>

      <FormRow label={"KPIs"} error={errors?.kpis?.message}>
        <Textarea
          disabled={isWorking}
          type="text"
          id="kpis"
          defaultValue={""}
          {...register("kpis", { required: "This field is required" })}
        />
      </FormRow>

      <FormRow label={"Target"} error={errors?.target?.message}>
        <Input
          disabled={isWorking}
          type="number"
          id="target"
          defaultValue={0}
          {...register("target", {
            required: "This field is required",
          })}
        />
      </FormRow>

      <FormRow label={"Actual"} error={errors?.actual?.message}>
        <Input
          disabled={isWorking}
          type="number"
          id="actual"
          defaultValue={0}
          {...register("actual", {
            required: "This field is required",
          })}
        />
      </FormRow>

      <FormRow label={"Status"} error={errors?.status?.message}>
        <Input
          disabled={isWorking}
          type="text"
          id="status"
          defaultValue={""}
          {...register("status", { required: "This field is required" })}
        />
      </FormRow>

      <FormRow label={"Action Taken"} error={errors?.actionTaken?.message}>
        <Textarea
          disabled={isWorking}
          type="text"
          id="actionTaken"
          defaultValue={""}
          {...register("actionTaken", { required: "This field is required" })}
        />
      </FormRow>

      <FormRow>
        <Button
          $sizes="small"
          $variations="secondary"
          type="reset"
          disabled={isWorking}
        >
          cancel
        </Button>
        <Button $sizes="small" $variations="primary" disabled={isWorking}>
          {isEditSession ? "Edit Plan" : "Create Plan"}
        </Button>
      </FormRow>
    </Form>
  );
};

export default CreateStrategicPlan;
