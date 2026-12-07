import styled, { css } from "styled-components";

const sizes = {
  small: css`
    font-size: 1.2rem;
    padding: 0.4rem 0.8rem;
    text-transform: uppercase;
    font-weight: 600;
    text-align: center;
  `,
  medium: css`
    font-size: 1.4rem;
    padding: 1.2rem 1.6rem;
    font-weight: 500;
  `,
  large: css`
    font-size: 1.6rem;
    padding: 1.2rem 2.4rem;
    font-weight: 900;
  `,
};

const variations = {
  primary: css`
    color: #e0e0e0;
    background-color: var(--color-brand-500);

    &:hover {
      color: var(--color-grey-0);
      background-color: var(--color-brand-800);
    }
  `,
  secondary: css`
    color: var(--color-grey-600);
    background-color: var(--color-grey-0);
    border: 1px solid var(--color-grey-200);

    &:hover {
      background-color: var(--color-grey-50);
    }
  `,
  danger: css`
    color: var(--color-red-100);
    background-color: var(--color-red-700);

    &:hover {
      background-color: var(--color-red-800);
    }
  `,

  svgIcon: css`
    fill: var(--color-red-100);
    color: var(--color-red-700);
    background-color: var(--color-grey-0);
    border: 1px solid var(--color-grey-200);

    &:hover {
      fill: var(--color-red-800);
      background-color: var(--color-grey-50);
      color: var(--color-red-800);
    }
  `,
};

const Button = styled.button`
  border-radius: var(--border-radius-md);
  box-shadow: var(--shadow-lg);
  ${(propButton) => sizes[propButton.$sizes]}
  ${(propButton) => variations[propButton.$variations]}
`;

//Default prop is not working on latest version of styled

Button.defaultProps = {
  $sizes: "large",
  $variations: "primary",
};

export default Button;
