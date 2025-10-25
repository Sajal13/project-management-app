'use client';

import React, {
  ButtonHTMLAttributes,
  PropsWithChildren,
  ReactElement
} from 'react';
import classNames from 'classnames';
import { twMerge } from 'tailwind-merge';

type Color = 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
type Variant = 'filled' | 'outlined';
type Size = 'small' | 'medium' | 'large';
type Type = 'button' | 'submit' | 'reset';
type Shape = 'square' | 'circle';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  color?: Color;
  variant?: Variant;
  size?: Size;
  type?: Type;
  className?: string;
  shape?: Shape;
}

const Button = ({
  startIcon,
  endIcon,
  color = 'primary',
  variant = 'filled',
  size = 'medium',
  type = 'button',
  shape,
  className,
  children,
  ...rest
}: PropsWithChildren<ButtonProps>) => {
  const baseClass = `flex items-center justify-center font-medium 
    focus:outline-none transition-all border duration-200 cursor-pointer`;

  const sizeClasses: Record<Size, string> = {
    small: 'px-3 py-1.5 text-sm rounded-sm',
    medium: 'px-4 py-2 text-base rounded-md',
    large: 'px-5 py-2.5 text-lg rounded-lg'
  };

  const shapeClasses: Record<Shape, Record<Size, string>> = {
    square: {
      small: 'p-2 text-sm rounded-sm',
      medium: 'p-3 text-base rounded-md',
      large: 'p-4 text-lg rounded-lg'
    },
    circle: {
      small: 'w-9 h-9 text-sm rounded-full',
      medium: 'w-11 h-11 text-base rounded-full',
      large: 'w-12 h-12 text-lg rounded-full'
    }
  };
  const variantClasses: Record<Color, Record<Variant, string>> = {
    primary: {
      filled:
        'bg-primary text-white border border-primary hover:bg-primary-hover hover:border-primary-hover',
      outlined:
        'border border-primary text-primary hover:bg-primary hover:text-white'
    },
    secondary: {
      filled:
        'bg-secondary text-primary border border-secondary hover:bg-secondary-hover hover:border-secondary-hover',
      outlined:
        'border border-secondary text-secondary hover:bg-secondary hover:text-primary-700'
    },
    success: {
      filled: classNames(
        'bg-success text-white border border-success hover:bg-success-hover hover:border-success-hover'
      ),
      outlined:
        'border border-success text-success hover:bg-success hover:text-white'
    },
    warning: {
      filled:
        'bg-warning text-white border border-warning hover:bg-warning-hover hover:border-warning-hover',
      outlined:
        'border border-warning text-warning hover:bg-warning hover:text-white'
    },
    danger: {
      filled:
        'bg-danger text-white border border-danger hover:bg-danger-hover hover:border-danger-hover',
      outlined:
        'border border-danger text-danger hover:bg-danger hover:text-white'
    }
  };

  const baseSizeClass = shape ? shapeClasses[shape][size] : sizeClasses[size];
  const buttonClass = twMerge(
    baseClass,
    baseSizeClass,
    variantClasses[color][variant],
    className
  );
  return (
    <button type={type} className={buttonClass} {...rest}>
      {React.isValidElement(startIcon)
        ? React.cloneElement(startIcon as ReactElement<any>, {
            className: classNames(
              (startIcon as ReactElement<any>).props?.className,
              'me-2'
            )
          })
        : startIcon}

      {children}

      {React.isValidElement(endIcon)
        ? React.cloneElement(endIcon as ReactElement<any>, {
            className: classNames(
              (endIcon as ReactElement<any>).props?.className,
              'ms-2'
            )
          })
        : endIcon}
    </button>
  );
};

export default Button;
