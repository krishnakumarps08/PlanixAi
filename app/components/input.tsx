import React, { forwardRef } from "react";
import { Input as HeroInput } from "@heroui/input";
import { InputProps as HeroInputProps } from "@heroui/input";

export interface CustomInputProps extends Omit<HeroInputProps, "size"> {
  size?: "sm" | "md" | "lg";
  variant?: "flat" | "bordered" | "faded" | "underlined";
  color?: "default" | "primary" | "secondary" | "success" | "warning" | "danger";
  radius?: "none" | "sm" | "md" | "lg" | "full";
  labelPlacement?: "inside" | "outside" | "outside-left";
  fullWidth?: boolean;
  isRequired?: boolean;
  isDisabled?: boolean;
  isInvalid?: boolean;
  errorMessage?: string;
}

export const Input = forwardRef<HTMLInputElement, CustomInputProps>(
  (
    {
      size = "md",
      variant = "bordered",
      color = "default",
      radius = "lg",
      labelPlacement = "inside",
      fullWidth = true,
      isRequired = false,
      isDisabled = false,
      isInvalid = false,
      errorMessage,
      className = "",
      ...props
    },
    ref
  ) => {
    const inputClasses = `
      ${className}
      [&_input]:text-black 
      [&_input]:placeholder-gray-400
      [&_input:focus]:text-black
    `.trim();

    return (
      <div className="w-full">
        <HeroInput
          ref={ref}
          size={size}
          variant={variant}
          color={isInvalid ? "danger" : color}
          radius={radius}
          labelPlacement={labelPlacement}
          fullWidth={fullWidth}
          isRequired={isRequired}
          isDisabled={isDisabled}
          isInvalid={isInvalid}
          errorMessage={errorMessage}
          className={inputClasses}
          classNames={{
            base: "w-full",
            mainWrapper: "w-full",
            inputWrapper: `
              !border !border-gray-300 
              bg-white 
              rounded-lg 
              transition-all duration-200
              !shadow-none
              !outline-none
              data-[hover=true]:!border-gray-400 
              data-[focus=true]:!border-indigo-600
              data-[focus=true]:!ring-2
              data-[focus=true]:!ring-indigo-600/20
              data-[invalid=true]:!border-red-500
              data-[disabled=true]:bg-gray-100
              group-data-[focus=true]:!border-indigo-600
            `,
            innerWrapper: "pb-0 !shadow-none",
            input: `
              text-black 
              placeholder:text-gray-400
              pt-6
              pb-2
              px-4
              !outline-none
              !shadow-none
              !ring-0
              !bg-transparent
              focus:!outline-none
              focus:!shadow-none
              focus:!ring-0
              focus:!bg-transparent
              data-[filled=true]:!bg-transparent
              [-webkit-autofill]:!bg-transparent
              [-webkit-autofill]:shadow-[0_0_0_30px_white_inset]
            `,
            label: `
              text-gray-500 
              text-sm
              font-normal
              absolute
              left-4
              transition-all 
              duration-200
              pointer-events-none
              origin-top-left
              top-1/2
              -translate-y-1/2
              group-data-[filled=true]:text-xs
              group-data-[filled=true]:top-2
              group-data-[filled=true]:translate-y-0
              group-data-[filled=true]:text-indigo-600
              group-data-[focus=true]:text-xs
              group-data-[focus=true]:top-2
              group-data-[focus=true]:translate-y-0
              group-data-[focus=true]:text-indigo-600
              group-data-[invalid=true]:text-red-500
              group-data-[disabled=true]:text-gray-400
            `,
            errorMessage: "text-red-500 text-xs mt-1",
          }}
          {...props}
        />
      </div>
    );
  }
);

Input.displayName = "Input";