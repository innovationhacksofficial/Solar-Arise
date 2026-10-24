import { forwardRef } from 'react';
import { motion } from 'framer-motion';

const variants = {
  primary:   'bg-forest-900 text-white hover:bg-forest-800 focus-visible:ring-forest-900',
  secondary: 'bg-white text-forest-900 border border-forest-900 hover:bg-forest-50 focus-visible:ring-forest-900',
  solar:     'bg-solar-500 text-forest-900 hover:bg-solar-600 focus-visible:ring-solar-500',
  ghost:     'text-forest-900 hover:bg-forest-50 focus-visible:ring-forest-900',
};
const sizes = {
  sm:   'px-4 py-2 text-sm',
  md:   'px-6 py-3 text-base',
  lg:   'px-8 py-4 text-base',
};

const Button = forwardRef(function Button(
  { variant = 'primary', size = 'md', className = '', children, as: Tag = 'button', ...props },
  ref
) {
  return (
    <Tag
      ref={ref}
      className={[
        'inline-flex items-center justify-center gap-2 rounded-xl font-semibold font-heading',
        'transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
        variants[variant],
        sizes[size],
        className,
      ].join(' ')}
      {...props}
    >
      {children}
    </Tag>
  );
});

export const MotionButton = motion(Button);

export default Button;
