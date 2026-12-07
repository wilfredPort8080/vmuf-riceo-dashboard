import { useSearchParams } from "react-router-dom";
import Select from "./Select";

const SortBy = ({ options, sortField }) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const sortValue = searchParams.get(sortField) || options.at(0).value;

  const handleOnchange = (e) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set(sortField, e.target.value);
    setSearchParams(newParams);
  };

  return (
    <Select
      options={options}
      $type="white"
      onChange={handleOnchange}
      value={sortValue}
    />
  );
};

export default SortBy;
