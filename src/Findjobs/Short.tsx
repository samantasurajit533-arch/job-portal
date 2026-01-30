import { useState } from "react";
import { Combobox, TextInput, useCombobox } from "@mantine/core";

const optionsList = [
  "Relevance",
  "Most Recent",
  "Salary (Low to High)",
  "Salary (High to Low)",
];

const Short = () => {
  const combobox = useCombobox();
  const [value, setValue] = useState("");

  const shouldFilterOptions = !optionsList.some((item) => item === value);

  const filteredOptions = shouldFilterOptions
    ? optionsList.filter((item) =>
        item.toLowerCase().includes(value.toLowerCase().trim())
      )
    : optionsList;

  const options = filteredOptions.map((item) => (
    <Combobox.Option value={item} key={item}>
      {item}
    </Combobox.Option>
  ));

  return (
    <Combobox
      onOptionSubmit={(optionValue) => {
        setValue(optionValue);
        combobox.closeDropdown();
      }}
      store={combobox}
    >
      <Combobox.Target>
        <TextInput
          className="rounded-2xl text-white placeholder-white border border-gray-300"
          styles={{
            input: {
              backgroundColor: "transparent",
              borderRadius: "16px",
              color: "white",
            },
          }}
          placeholder="Relevance"
          value={value}
          onChange={(event) => {
            setValue(event.currentTarget.value);
            combobox.openDropdown();
            combobox.updateSelectedOptionIndex();
          }}
          onClick={() => combobox.openDropdown()}
          onFocus={() => combobox.openDropdown()}
          onBlur={() => combobox.closeDropdown()}
        />
      </Combobox.Target>

      <Combobox.Dropdown>
        <Combobox.Options>
          {options.length === 0 ? (
            <Combobox.Empty>Nothing found</Combobox.Empty>
          ) : (
            options
          )}
        </Combobox.Options>
      </Combobox.Dropdown>
    </Combobox>
  );
};

export default Short;
