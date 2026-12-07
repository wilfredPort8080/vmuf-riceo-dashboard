import styled from "styled-components";
import HeadherNav from "./HeaderNav";

const Header = styled.header`
  background-color: var(--color-grey-0);
  border-bottom: 1px solid var(--color-brand-50);
  padding: 1.2rem 4.8rem;

  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 1rem;
`;

const HeaderMenu = () => {
  return (
    <Header>
      <HeadherNav />
    </Header>
  );
};

export default HeaderMenu;
