import styled from "styled-components";
import { useDarkMode } from "../hook/useDarkMode";

const StyledLogoLittle = styled.div`
  text-align: center;

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.7rem;
`;

const Img = styled.img`
  height: 3rem;
  width: auto;
`;

const LogoLittleSideBar = () => {
  const { isDarkMode } = useDarkMode();
  return (
    <StyledLogoLittle>
      <Img
        src={isDarkMode ? "riceo-black.png" : "riceo-light.png"}
        alt="company logo"
      />
      <span>RICEO</span>
    </StyledLogoLittle>
  );
};

export default LogoLittleSideBar;
