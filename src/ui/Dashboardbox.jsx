import styled from "styled-components";

const DashboardBox = styled.div`
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);

  border: 1px solid rgba(255, 255, 255, 0.2);

  border-radius: 16px;
  padding: 20px;

  box-shadow:
    0 8px 32px rgba(0, 0, 0, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);

  font-weight: 900;
  font-size: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-around;

  & svg {
    width: 5rem;
    height: 5rem;
    fill: #15803d;
  }
`;

export default DashboardBox;
