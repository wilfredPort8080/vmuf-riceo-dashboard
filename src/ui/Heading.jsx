import styled, { css } from "styled-components";

const Heading = styled.h1`
  ${(propsHeading) =>
    propsHeading.as === "h1" &&
    css`
      font-size: 4rem;
      font-weight: 600;
    `}

  ${(propsHeading) =>
    propsHeading.as === "h2" &&
    css`
      font-size: 3rem;
      font-weight: 600;
    `}
      ${(propsHeading) =>
    propsHeading.as === "h3" &&
    css`
      font-size: 2.5rem;
      font-weight: 600;
    `}

    ${(propsHeading) =>
    propsHeading.as === "h4" &&
    css`
      font-size: 2rem;
      font-weight: 600;
      text-align: center;
    `}
    
    ${(propsHeading) =>
    propsHeading.as === "h5" &&
    css`
      font-size: 1.5rem;
      font-weight: 600;
    `}

    ${(propsHeading) =>
    propsHeading.as === "h6" &&
    css`
      font-size: 1rem;
      font-weight: 600;
    `}


    line-height: 1.4;
`;

export default Heading;
