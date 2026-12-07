import styled, { keyframes } from "styled-components";
import { css } from "styled-components";

const rotate = keyframes`
    to {
        transform: rotate(1turn);
    }
`;

const Loader = styled.div`
  margin: 4.8rem auto;
  width: 6.4rem;
  aspect-ratio: 1;
  border-radius: 50%;
  background:
    radial-gradient(farthest-side, var(--color-brand-600) 94%, #0000) top/20px
      10px no-repeat,
    conic-gradient(var(--color-silver-100) 10%, var(--color-brand-600));
  -webkit-mask: radial-gradient(
    farthest-side,
    #0000 calc(100% - 7px),
    var(--color-red-700) 0
  );

  ${(propsMini) =>
    propsMini.$type === "mini" &&
    css`
      width: 3rem;
      margin: 0 auto;
    `}
  transition: all .3s ease-in-out;
  animation: ${rotate} 1.5s infinite linear;
`;

export default Loader;
