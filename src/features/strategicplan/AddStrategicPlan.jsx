import Button from "../../ui/Button";
import Modal from "../../ui/Modal";

import styled from "styled-components";
import CreateStrategicPlan from "./CreateStrategicPlan";

const StyledButtonList = styled.div`
  display: flex;
  gap: 0.5rem;
  font-size: 1rem;
`;

const AddStrategicPlan = () => {
  return (
    <Modal>
      <StyledButtonList>
        <Modal.OpenButton buttonClick="strategic-plan-form">
          <Button $sizes="small" $variations="primary">
            Add +
          </Button>
        </Modal.OpenButton>
        <Modal.Window name="strategic-plan-form">
          <CreateStrategicPlan />
        </Modal.Window>
      </StyledButtonList>
    </Modal>
  );
};

export default AddStrategicPlan;
