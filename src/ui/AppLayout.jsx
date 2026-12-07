import { Outlet } from "react-router-dom";
import styled from "styled-components";
import HeaderMenu from "./HeaderMenu";
import SideBarNav from "./SideBarNav";

const StyledAppLayout = styled.div`
  display: grid;
  grid-template-columns: auto 1fr;
  grid-template-rows: auto 1fr;

  height: 100dvh;
`;

const Main = styled.main`
  background-color: var(--color-grey-100);
  padding: 4rem 4.8rem 6.4rem;
  overflow: auto;
`;

const AppLayout = () => {
  return (
    <StyledAppLayout>
      <HeaderMenu />
      <SideBarNav />
      <Main>
        <Outlet />
      </Main>
    </StyledAppLayout>
  );
};

export default AppLayout;
