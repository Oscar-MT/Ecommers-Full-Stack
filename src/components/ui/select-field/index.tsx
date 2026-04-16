import { clsx } from "clsx";
import { useId } from "react";

import { Label } from "../label";
import { Option, Select } from "../select";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectFieldProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: SelectOption[];
  placeholder?: string;
}

export function SelectField({
  label,
  id: providedId,
  options,
  placeholder,
  className,
  ...props
}: SelectFieldProps) {
  const generatedId = useId();
  const id = providedId || generatedId;

  return (
    <div className={clsx("flex flex-col gap-2", className)}>
      <Label htmlFor={id}>{label}</Label>
      <Select id={id} {...props}>
        {placeholder && <Option value="">{placeholder}</Option>}
        {options.map((option) => (
          <Option key={option.value} value={option.value}>
            {option.label}
          </Option>
        ))}
      </Select>
    </div>
  );
}
