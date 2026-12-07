import styled from "styled-components";
import { useDarkMode } from "../hook/useDarkMode";

const StyledLogo = styled.div`
  text-align: center;

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.7rem;
`;

const Img = styled.img`
  height: 9.6rem;
  width: auto;
`;

const Logo = () => {
  const { isDarkMode } = useDarkMode();
  return (
    <StyledLogo>
      <Img
        src={isDarkMode ? "riceo-black.png" : "riceo-light.png"}
        alt="company logo"
      />

      <span>Research, Innovation & Community Extension Office</span>
    </StyledLogo>
  );
};

export default Logo;
