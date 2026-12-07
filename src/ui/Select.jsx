import styled from "styled-components";

const StyledSelect = styled.select`
  font-family: inherit;
  font-size: 1.4rem;
  padding: 0.8rem 1.2rem;
  border-radius: var(--border-radius-sm);
  font-weight: 500;
  box-shadow: var(--shadow-sm);

  border: 1px solid
    ${(props) =>
      props.type === "white"
        ? "var(--color-green-700)"
        : "var(--color-grey-300)"};
`;

const Select = ({ options, onChange, value, ...props }) => {
  return (
    <StyledSelect {...props} onChange={onChange} value={value}>
      {options.map((data) => (
        <option value={data.value} key={data.value}>
          {data.label}
        </option>
      ))}
    </StyledSelect>
  );
};

export default Select;
