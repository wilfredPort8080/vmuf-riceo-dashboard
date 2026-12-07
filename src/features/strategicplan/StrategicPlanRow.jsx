import styled from "styled-components";
import TableCompound from "../../ui/TableCompound";
import Modal from "../../ui/Modal";
import Button from "../../ui/Button";
import { HiPencil, HiTrash } from "react-icons/hi2";
import ConfirmDelete from "../../ui/ConfirmDelete";
import useDeletePlan from "./useDeletePlan";
import CreateStrategicPlan from "./CreateStrategicPlan";

const StyledBox = styled.div`
  font-size: 1.6rem;
  font-weight: 600;
  color: var(--color-grey-600);
  font-family: "sono";

  & span {
    margin-left: 1rem;
  }
`;

const StyledButton = styled.div`
  display: flex;
`;

const StrategicPlanRow = ({ plan }) => {
  const { academicYear, kra, kpis, target, actual, status, id, actionTaken } =
    plan;

  const { deleteStrategicPlanById, isPending } = useDeletePlan();
  return (
    <TableCompound.Row>
      <StyledBox>{academicYear}</StyledBox>
      <StyledBox>{kra}</StyledBox>
      <StyledBox>{kpis}</StyledBox>
      <StyledBox>
        <span>{target}</span>
      </StyledBox>
      <StyledBox>
        <span>{actual}</span>
      </StyledBox>
      <StyledBox>
        <p>{status}</p>
        <p>{actionTaken}</p>
      </StyledBox>

      <StyledButton>
        <Modal>
          <Modal.OpenButton buttonClick={"strategic-plan-edit"}>
            <Button $sizes="small" $variations="secondary">
              <HiPencil />
            </Button>
          </Modal.OpenButton>
          <Modal.Window name={"strategic-plan-edit"}>
            <CreateStrategicPlan planEdit={plan} />
          </Modal.Window>

          <Modal.OpenButton buttonClick={"delete-strategic-plan"}>
            <Button $sizes={"small"} $variations={"svgIcon"}>
              <HiTrash />
            </Button>
          </Modal.OpenButton>
          <Modal.Window name={"delete-strategic-plan"}>
            <ConfirmDelete
              resourceName={kra}
              disabled={isPending}
              onConfirm={() => deleteStrategicPlanById(id)}
            />
          </Modal.Window>
        </Modal>
      </StyledButton>
    </TableCompound.Row>
  );
};

export default StrategicPlanRow;
