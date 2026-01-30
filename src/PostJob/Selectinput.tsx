import { useState } from 'react';
import { InputBase, Combobox, useCombobox, ScrollArea } from '@mantine/core';

type SelectInputProps = {
  label?: string;
  options: string[];
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
};

const SelectInput = ({
  label,
  options,
  placeholder,
  value,
  onChange,
}: SelectInputProps) => {
  const combobox = useCombobox({
    onDropdownClose: () => combobox.resetSelectedOption(),
  });

  const [search, setSearch] = useState(value || '');

  const filteredOptions = options.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase().trim())
  );

  return (
    <div>
      {label && (
        <label className="text-sm font-medium mb-1 block">{label}</label>
      )}

      <Combobox
        store={combobox}
        onOptionSubmit={(val) => {
          setSearch(val);
          onChange?.(val);       // controlled from parent
          combobox.closeDropdown();
        }}
      >
        <Combobox.Target>
          <InputBase withAsterisk
            rightSection={<Combobox.Chevron />}
            rightSectionPointerEvents="none"
            placeholder={placeholder}
            value={search}
            onClick={() => combobox.openDropdown()}
            onFocus={() => combobox.openDropdown()}
            onBlur={() => combobox.closeDropdown()}
            onChange={(e) => {
              setSearch(e.currentTarget.value);
              combobox.updateSelectedOptionIndex();
            }}
          />
        </Combobox.Target>

        <Combobox.Dropdown>
          <Combobox.Options>
            <ScrollArea.Autosize mah={200} type='scroll'/>
            {filteredOptions.length > 0 ? (
              filteredOptions.map((item) => (
                <Combobox.Option value={item} key={item}>
            
                  {item}
                </Combobox.Option>
              ))
            ) : (
              <Combobox.Empty>Nothing found</Combobox.Empty>
            )}
          </Combobox.Options>
        </Combobox.Dropdown>
      </Combobox>
    </div>
  );
};

export default SelectInput;
