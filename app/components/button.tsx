import React, { forwardRef } from "react";
import { Button as HeroButton } from "@heroui/button";
import { ButtonProps as HeroButtonProps } from "@heroui/button";

export interface CustomButtonProps extends Omit<HeroButtonProps, 'size'> {
  size?: "sm" | "md" | "lg";
  variant?: "solid" | "bordered" | "light" | "flat" | "faded" | "shadow" | "ghost";
  color?: "default" | "primary" | "secondary" | "success" | "warning" | "danger";
  radius?: "none" | "sm" | "md" | "lg" | "full";
  fullWidth?: boolean;
  isDisabled?: boolean;
  isLoading?: boolean;
  loadingText?: string;
  startContent?: React.ReactNode;
  endContent?: React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, CustomButtonProps>(
  ({
    size = "md",
    variant = "solid",
    color = "primary",
    radius = "lg",
    fullWidth = false,
    isDisabled = false,
    isLoading = false,
    loadingText,
    startContent,
    endContent,
    children,
    className = "",
    ...props
  }, ref) => {
    // Size-based padding and font classes
    const sizeClasses = {
      sm: "px-4 py-2 text-sm min-h-8",
      md: "px-6 py-3 text-base min-h-10",
      lg: "px-8 py-4 text-lg min-h-12"
    };

    // Radius classes
    const radiusClasses = {
      none: "rounded-none",
      sm: "rounded-sm",
      md: "rounded-md",
      lg: "rounded-lg",
      full: "rounded-full"
    };

    const buttonClasses = `
      ${className}
      font-semibold
      ${sizeClasses[size]}
      ${radiusClasses[radius]}
      transition-all
      duration-200
      ease-in-out
      shadow-sm
      active:scale-95
      focus:outline-none
      focus:ring-2
      focus:ring-offset-2
      ${fullWidth ? "w-full" : ""}
      ${variant === "solid" && color === "primary" ? "bg-blue-600 text-white hover:bg-blue-700 hover:shadow-md focus:ring-blue-500 active:bg-blue-800" : ""}
      ${variant === "solid" && color === "default" ? "bg-gray-600 text-white hover:bg-gray-700 hover:shadow-md focus:ring-gray-500 active:bg-gray-800" : ""}
      ${variant === "solid" && color === "secondary" ? "bg-purple-600 text-white hover:bg-purple-700 hover:shadow-md focus:ring-purple-500 active:bg-purple-800" : ""}
      ${variant === "solid" && color === "success" ? "bg-green-600 text-white hover:bg-green-700 hover:shadow-md focus:ring-green-500 active:bg-green-800" : ""}
      ${variant === "solid" && color === "warning" ? "bg-yellow-600 text-white hover:bg-yellow-700 hover:shadow-md focus:ring-yellow-500 active:bg-yellow-800" : ""}
      ${variant === "solid" && color === "danger" ? "bg-red-600 text-white hover:bg-red-700 hover:shadow-md focus:ring-red-500 active:bg-red-800" : ""}
      ${variant === "bordered" ? "border-2 bg-transparent hover:shadow-sm" : ""}
      ${variant === "bordered" && color === "primary" ? "border-blue-600 text-blue-600 hover:bg-blue-50 focus:ring-blue-500 active:bg-blue-100" : ""}
      ${variant === "bordered" && color === "default" ? "border-gray-600 text-gray-600 hover:bg-gray-50 focus:ring-gray-500 active:bg-gray-100" : ""}
      ${variant === "bordered" && color === "success" ? "border-green-600 text-green-600 hover:bg-green-50 focus:ring-green-500 active:bg-green-100" : ""}
      ${variant === "bordered" && color === "danger" ? "border-red-600 text-red-600 hover:bg-red-50 focus:ring-red-500 active:bg-red-100" : ""}
      ${variant === "light" && color === "primary" ? "text-blue-600 hover:bg-blue-50 focus:ring-blue-500 active:bg-blue-100" : ""}
      ${variant === "light" && color === "default" ? "text-gray-600 hover:bg-gray-50 focus:ring-gray-500 active:bg-gray-100" : ""}
      ${variant === "light" && color === "success" ? "text-green-600 hover:bg-green-50 focus:ring-green-500 active:bg-green-100" : ""}
      ${variant === "light" && color === "danger" ? "text-red-600 hover:bg-red-50 focus:ring-red-500 active:bg-red-100" : ""}
      ${variant === "ghost" ? "bg-transparent hover:bg-opacity-10" : ""}
      ${variant === "ghost" && color === "primary" ? "text-blue-600 hover:bg-blue-100 focus:ring-blue-500" : ""}
      ${variant === "ghost" && color === "default" ? "text-gray-600 hover:bg-gray-100 focus:ring-gray-500" : ""}
      ${variant === "shadow" && color === "primary" ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30 hover:bg-blue-700 hover:shadow-blue-500/40 focus:ring-blue-500" : ""}
      ${variant === "shadow" && color === "success" ? "bg-green-600 text-white shadow-lg shadow-green-500/30 hover:bg-green-700 hover:shadow-green-500/40 focus:ring-green-500" : ""}
      ${isDisabled ? "opacity-50 cursor-not-allowed hover:bg-current hover:shadow-current active:scale-100" : "cursor-pointer"}
    `.trim();

    return (
      <HeroButton
        ref={ref}
        size={size}
        variant="flat"
        radius={radius}
        fullWidth={fullWidth}
        isDisabled={isDisabled || isLoading}
        isLoading={isLoading}
        startContent={!isLoading ? startContent : undefined}
        endContent={!isLoading ? endContent : undefined}
        className={buttonClasses}
        {...props}
      >
        {isLoading && loadingText ? loadingText : children}
      </HeroButton>
    );
  }
);

Button.displayName = "Button";