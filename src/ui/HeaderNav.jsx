import { useEffect, useRef } from "react";
import { HiOutlineMoon, HiOutlineSun } from "react-icons/hi2";
import ButtonHeadIcon from "./ButtonHeadIcon";
import { useDarkMode } from "../hook/useDarkMode";
import styled from "styled-components";
import gsap from "gsap";

const StyledHeaderMenu = styled.ul`
  display: flex;
  gap: 0.3rem;
`;

const IconWrapper = styled.span`
  display: inline-block;
`;

const HeadherNav = () => {
  const iconRef = useRef(null);
  const { toggleBtnDark, isDarkMode } = useDarkMode();

  useEffect(() => {
    gsap.fromTo(
      iconRef.current,
      {
        rotate: -180,
        scale: 0.5,
      },
      {
        rotate: 0,
        scale: 1,
        duration: 2,
        ease: "back.out(1.7)",
      },
    );
  }, [isDarkMode]);

  return (
    <StyledHeaderMenu>
      <li>
        <ButtonHeadIcon onClick={toggleBtnDark}>
          <IconWrapper ref={iconRef}>
            {isDarkMode ? <HiOutlineMoon /> : <HiOutlineSun />}
          </IconWrapper>
        </ButtonHeadIcon>
      </li>
    </StyledHeaderMenu>
  );
};

export default HeadherNav;
