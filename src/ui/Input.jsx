import styled from "styled-components";

const Input = styled.input`
  padding: 1rem;
  border-radius: var(--border-radius-md);
  font-size: 1.5rem;
  border: 1px solid var(--color-grey-300);

  &:focus {
    border: 1px solid var(--color-grey-400);
    box-shadow: 0 0 0 2px var(--color-brand-200);
  }
`;

export default Input;
