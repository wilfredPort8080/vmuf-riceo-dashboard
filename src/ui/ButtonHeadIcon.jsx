import styled from "styled-components";

const ButtonHeadIcon = styled.button`
  background: none;
  border: none;
  padding: 0.6rem;
  border-radius: var(--border-radius-sm);
  transition: all 0.5s ease-in;

  &:hover {
    color: var(--color-brand-700);
    background-color: var(--color-grey-100);
  }
  & svg {
    width: 2.3rem;
    height: 2.3rem;
    color: var(--color-brand-500);
  }
  &:focus {
    outline: none;
  }
`;

export default ButtonHeadIcon;
