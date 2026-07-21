import React from 'react';
import { useReveal } from '../hooks/useReveal';

interface RevealProps {
  as?: keyof JSX.IntrinsicElements;
  className?: string;
  children: React.ReactNode;
}

/** Thin wrapper that applies the ported .reveal / .in-view treatment. */
export default function Reveal({ as = 'div', className = '', children }: RevealProps) {
  const { ref, inView } = useReveal<HTMLElement>();
  const Tag = as as any;
  return (
    <Tag ref={ref} className={`reveal${inView ? ' in-view' : ''}${className ? ` ${className}` : ''}`}>
      {children}
    </Tag>
  );
}
