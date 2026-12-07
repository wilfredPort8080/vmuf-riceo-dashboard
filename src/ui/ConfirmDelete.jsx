import styled from "styled-components";
import Button from "./Button";
import Heading from "./Heading";

const StyledConfirmDelete = styled.div`
  width: 40rem;
  display: flex;

  flex-direction: column;
  gap: 1.2rem;

  & p {
    color: var(--color-grey-500);
    margin-bottom: 1.2rem;
  }

  & div {
    display: flex;
    justify-content: flex-end;
    gap: 0.5rem;
  }
`;

const ConfirmDelete = ({ resourceName, onConfirm, disabled, handleModal }) => {
  return (
    <StyledConfirmDelete>
      <Heading as="h3">{resourceName}</Heading>
      <p>
        Are you sure you want to delete this {resourceName} permanently? This
        action cannot be undone.
      </p>

      <div>
        <Button
          $sizes="medium"
          $variations="secondary"
          disabled={disabled}
          onClick={() => handleModal?.()}
        >
          Cancel
        </Button>
        <Button
          $sizes="medium"
          $variations="danger"
          disabled={disabled}
          onClick={() => onConfirm()}
        >
          Delete
        </Button>
      </div>
    </StyledConfirmDelete>
  );
};

export default ConfirmDelete;
