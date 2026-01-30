import { useState } from "react";
import { Combobox, Checkbox, Group, Pill, PillsInput, useCombobox } from "@mantine/core";

const MultiInput = ({ placeholder, icon, dataList }: any) => {
  const combobox = useCombobox();
  const [search, setSearch] = useState("");
  const [data, setData] = useState<string[]>(dataList);
  const [value, setValue] = useState<string[]>([]);

  const filtered = data.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  const exactMatch = data.some(
    (item) => item.trim().toLowerCase() === search.trim().toLowerCase()
  );

  const handleSelect = (val: string) => {
    if (val === "$create") {
      const newItem = search.trim();
      setData((prev) => [...prev, newItem]);
      setValue((prev) => [...prev, newItem]);
      setSearch("");
      return;
    }

    setValue((prev) =>
      prev.includes(val) ? prev.filter((v) => v !== val) : [...prev, val]
    );
  };

  return (
    <Combobox store={combobox} onOptionSubmit={handleSelect}>
      <Combobox.DropdownTarget>
        <PillsInput
          variant="filled"
          onClick={() => combobox.openDropdown()}
          className="bg-[#166dc4] border border-white rounded-lg  text-white cursor-pointer"
          leftSection={
            <div className="p-1 bg-yellow-400 rounded-full text-black mr-2">
              {icon}
            </div>
          }
          rightSection={<Combobox.Chevron />}
        >
          <Pill.Group>
            {value.map((v) => (
              <Pill
                key={v}
                withRemoveButton
                onRemove={() =>
                  setValue((prev) => prev.filter((i) => i !== v))
                }
              >
                {v}
              </Pill>
            ))}

            <Combobox.EventsTarget>
              <PillsInput.Field
                value={search}
                onChange={(e) => setSearch(e.currentTarget.value)}
                onFocus={() => combobox.openDropdown()}
                className="text-white placeholder:text-gray-300"
                placeholder={value.length === 0 ? placeholder : undefined}
              />
            </Combobox.EventsTarget>
          </Pill.Group>
        </PillsInput>
      </Combobox.DropdownTarget>

      <Combobox.Dropdown>
        <Combobox.Options>
          {filtered.map((item) => (
            <Combobox.Option value={item} key={item}>
              <Group gap={6}>
                <Checkbox size="xs" readOnly checked={value.includes(item)} />
                {item}
              </Group>
            </Combobox.Option>
          ))}

          {!exactMatch && search.trim() && (
            <Combobox.Option value="$create">
              + Create "{search.trim()}"
            </Combobox.Option>
          )}

          {filtered.length === 0 && search.length > 0 && (
            <Combobox.Empty>No match found</Combobox.Empty>
          )}
        </Combobox.Options>
      </Combobox.Dropdown>
    </Combobox>
  );
};

export default MultiInput;
