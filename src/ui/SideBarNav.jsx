import styled from "styled-components";
import Logo from "./Logo";
import SideMainMenu from "./SideMainMenu";
import { useState } from "react";
import LogoLittleSideBar from "./LogoLittleSideBar";
import SideMainMenuLittle from "./SideMainMenuLittle";

const StyledSideBarNav = styled.div`
  background-color: var(--color-grey-0);
  border-right: 1px solid var(--color-brand-50);
  grid-row: 1/-1;

  display: flex;
  flex-direction: column;
  gap: 2.2rem;

  width: ${(propsWidth) => (propsWidth.$sideOpen ? "24rem" : "7rem")};
  padding: ${(propsPadding) =>
    propsPadding.$sideOpen ? "3.2rem 2.4rem" : "1rem"};
  transition:
    width 0.3s ease-in-out,
    padding 0.3s ease-in-out;
`;

const ContentWrapper = styled.div`
  transition: opacity 0.3s ease-in-out;
  overflow: hidden;
`;

const Footer = styled.footer`
  margin-top: auto;
  padding: 1.2rem 2rem;
  font-size: 1rem;
  text-align: center;
  opacity: ${(propsFooter) => (propsFooter.$sideOpen ? 1 : 1)};
  transition: opacity 0.3s ease-in-out;
`;

const SideBarNav = () => {
  const [sideOpen, setSideOpen] = useState(false);
  return (
    <StyledSideBarNav $sideOpen={sideOpen}>
      <div onClick={() => setSideOpen(!sideOpen)}>
        {sideOpen ? <Logo sideOpen={sideOpen} /> : <LogoLittleSideBar />}
      </div>
      <ContentWrapper $sideOpen={sideOpen}>
        {sideOpen ? <SideMainMenu /> : <SideMainMenuLittle />}
      </ContentWrapper>

      <Footer $sideOpen={sideOpen}>
        {sideOpen ? (
          <p>&copy; all rights reserved {new Date().getFullYear()}</p>
        ) : (
          ""
        )}
        {sideOpen ? <span>version 1.0</span> : <span>v1.0</span>}
      </Footer>
    </StyledSideBarNav>
  );
};

export default SideBarNav;
