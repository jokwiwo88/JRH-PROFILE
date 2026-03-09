import React from 'react';
import { cn } from '../lib/utils';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  className?: string;
  id?: string;
  animation?: string;
  delay?: number;
}

export const Section = ({ children, className, animation = "fade-up", delay = 0, ...props }: SectionProps) => {
  return (
    <section 
      className={cn("section-padding", className)} 
      data-aos={animation}
      data-aos-delay={delay}
      {...props}
    >
      <div className="container-custom">
        {children}
      </div>
    </section>
  );
};
