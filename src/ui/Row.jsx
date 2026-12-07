import styled, { css } from "styled-components";

const Row = styled.div`
  display: flex;
  ${(propsRow) =>
    propsRow.type === "horizontal" &&
    css`
      justify-content: space-between;
      align-items: center;
    `}

  ${(propsRow) =>
    propsRow.type === "vertical" &&
    css`
      flex-direction: column;
      gap: 1.5rem;
      padding-top: 1rem;
    `}
`;

//styled-version 6.5 is not working anymore with defaultProps, so we need to set the default value for the type prop in the component itself.
Row.defaultProps = {
  type: "vertical",
};

export default Row;
