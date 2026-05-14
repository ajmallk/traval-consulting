import { motion } from 'motion/react';
import { cn } from '../../lib/utils';
import React from 'react';

interface GradientButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function GradientButton({
  children,
  className,
  variant = 'primary',
  size = 'md',
  ...props
}: GradientButtonProps) {
  const variants = {
    primary: 'bg-gradient-to-r from-[#4DA8DA] to-[#F9D342] text-[#1E293B] shadow-lg hover:shadow-xl hover:opacity-90',
    secondary: 'bg-[#1E293B] text-white hover:bg-[#2D3748]',
    outline: 'border-2 border-[#4DA8DA] text-[#4DA8DA] hover:bg-[#4DA8DA] hover:text-white'
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg font-semibold'
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        'rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#4DA8DA] focus:ring-offset-2',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}
