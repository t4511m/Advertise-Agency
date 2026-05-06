'use client';

import {
  forwardRef,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';

type Variant = 'fire' | 'wire' | 'white' | 'ghost-w';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  ripple?: boolean;
  children: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'fire', ripple = false, children, className = '', onClick, ...rest },
  ref,
) {
  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (ripple) {
      const btn = e.currentTarget;
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      const span = document.createElement('span');
      span.className = 'ripple';
      span.style.width = `${size}px`;
      span.style.height = `${size}px`;
      span.style.left = `${x}px`;
      span.style.top = `${y}px`;
      btn.appendChild(span);
      window.setTimeout(() => span.remove(), 800);
    }
    onClick?.(e);
  };

  return (
    <button
      ref={ref}
      className={`btn btn-${variant} ${className}`.trim()}
      onClick={handleClick}
      {...rest}
    >
      {children}
    </button>
  );
});
