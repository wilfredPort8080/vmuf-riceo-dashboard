import { useContext, createContext } from "react";

import styled from "styled-components";

const StyledTable = styled.div`
  border: 1px solid var(--color-grey-200);
  font-size: 1.4rem;
  background-color: var(--color-grey-0);
  border-radius: 7px;
  overflow: auto;
`;

const CommonRow = styled.div`
  display: grid;

  display: grid;
  grid-template-columns: ${(porpCommnRow) => porpCommnRow.$columns};
  column-gap: 2.4rem;
  align-items: center;
`;

const StyledHeader = styled(CommonRow)`
  background-color: var(--color-grey-50);
  border-bottom: 1px solid var(--color-brand-100);
  text-transform: uppercase;
  letter-spacing: 0.4px;
  font-weight: 600;
  color: var(--color-grey-600);
  padding: 1.6rem 2.4rem;
`;

const StyledRow = styled(CommonRow)`
  padding: 1.4rem 2.4rem;

  &:not(:last-child) {
    border-bottom: 1px solid var(--color-brand-100);
  }
`;

const StyledBody = styled.section`
  margin: 0.4rem 0;
`;

const StyledEmpty = styled.div`
  font-size: 1.6rem;
  font-weight: 500;
  text-align: center;
  margin: 2.4rem;
`;

const StyledFooter = styled.footer`
  background-color: var(--color-grey-50);
  padding: 1.2rem;
`;

const TableCompoundContext = createContext();

const TableCompound = ({ $columns, children }) => {
  const value = {
    $columns,
  };

  return (
    <TableCompoundContext.Provider value={value}>
      <StyledTable role={"table"}>{children}</StyledTable>
    </TableCompoundContext.Provider>
  );
};

const Header = ({ children }) => {
  const { $columns } = useContext(TableCompoundContext);

  return (
    <StyledHeader role={"row"} $columns={$columns} as={"header"}>
      {children}
    </StyledHeader>
  );
};
const Row = ({ children }) => {
  const { $columns } = useContext(TableCompoundContext);
  return (
    <StyledRow $columns={$columns} role="row">
      {children}
    </StyledRow>
  );
};

const Body = ({ resourData, render }) => {
  if (!resourData.length) return <StyledEmpty>No data to be shown</StyledEmpty>;
  return <StyledBody>{resourData.map(render)}</StyledBody>;
};

const Footer = ({ children }) => {
  return <StyledFooter>{children}</StyledFooter>;
};

TableCompound.Header = Header;
TableCompound.Row = Row;
TableCompound.Body = Body;
TableCompound.Footer = Footer;

export default TableCompound;
