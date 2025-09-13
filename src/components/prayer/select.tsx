"use client";

import React, { useState } from "react";
import CreatableSelect from "react-select/creatable";

type Option = {
  value: string;
  label: string;
};

const initialOptions: Option[] = [
  { value: "next.js", label: "Next.js" },
  { value: "sveltekit", label: "SvelteKit" },
  { value: "nuxt.js", label: "Nuxt.js" },
  { value: "remix", label: "Remix" },
  { value: "astro", label: "Astro" },
];

export default function ExampleCreatableSelect() {
  const [options, setOptions] = useState(initialOptions);
  const [value, setValue] = useState<Option | null>(null);

  const handleChange = (newValue: Option | null) => {
    setValue(newValue);
  };

  const handleCreate = (inputValue: string) => {
    const newOption = { value: inputValue.toLowerCase(), label: inputValue };
    setOptions((prev) => [...prev, newOption]);
    setValue(newOption);
  };

  return (
    <div className="w-[250px]">
      <CreatableSelect
        isClearable
        onChange={handleChange}
        onCreateOption={handleCreate}
        options={options}
        value={value}
        styles={{
          control: (base) => ({
            ...base,
            borderColor: "#e2e8f0",
            ":hover": {
              borderColor: "#e2e8f0",
            },
          }),
        }}
        placeholder="Select or add..."
      />
    </div>
  );
}
