import { useState } from "react";
import Select from "./Select";

const Options = ({ options, register, name }) => {
  const [value, setValue] = useState();

  const handleOnChange = (e) => {
    setValue(e.target.value);
  };

  return (
    <Select
      options={options}
      type="white"
      onChange={handleOnChange}
      value={value}
      {...register(name, {
        required: "This field is required",
      })}
    />
  );
};

export default Options;
