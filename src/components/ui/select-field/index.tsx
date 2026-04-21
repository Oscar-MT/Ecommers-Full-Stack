import { ComponentPropsWithoutRef, forwardRef, useId } from "react";

import { Label } from "../label";
import { Option, Select } from "../select";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectFieldProps extends ComponentPropsWithoutRef<"select"> {
  label: string;
  options: SelectOption[];
  placeholder?: string;
  error?: string;
}

export const SelectField = forwardRef<HTMLSelectElement, SelectFieldProps>(
  (
    {
      label,
      id: providedId,
      options,
      placeholder,
      className,
      error,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const id = providedId || generatedId;

    return (
      <div className="flex flex-col gap-2">
        <Label htmlFor={id}>{label}</Label>
        <Select ref={ref} id={id} className={className} {...props}>
          {placeholder && <Option value="">{placeholder}</Option>}
          {options.map((option) => (
            <Option key={option.value} value={option.value}>
              {option.label}
            </Option>
          ))}
        </Select>
        {error && <p className="text-sm text-error">{error}</p>}
      </div>
    );
  }
);

SelectField.displayName = "SelectField";
