import { ComponentPropsWithoutRef, forwardRef, useId } from "react";

import { Input } from "../input";
import { Label } from "../label";

interface InputFieldProps extends ComponentPropsWithoutRef<"input"> {
  label: string;
  error?: string;
}

export const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  ({ label, id: providedId, className, error, ...props }, ref) => {
    const generatedId = useId();
    const id = providedId || generatedId;

    return (
      <div className="flex flex-col gap-2">
        <Label htmlFor={id}>{label}</Label>
        <Input ref={ref} id={id} className={className} {...props} />
        {error && <p className="text-sm text-error">{error}</p>}
      </div>
    );
  }
);
