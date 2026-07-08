import { forwardRef } from 'react';

/**
 * Reusable Button component with multiple premium styles and active states.
 * Supports primary gradient, secondary glassmorphism, danger outline/solid, and ghost.
 */
const Button = forwardRef(({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  type = 'button',
  onClick,
  ...props
}, ref) => {
  const baseStyles =
    'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-300 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-950 disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100';

  const variants = {
    primary:
      'bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white hover:opacity-95 hover:shadow-[0_0_20px_rgba(99,102,241,0.4)] focus:ring-indigo-500 border border-indigo-400/20',
    secondary:
      'bg-slate-900/60 text-slate-300 border border-slate-800 hover:border-slate-700 hover:bg-slate-850 hover:text-white focus:ring-slate-700 backdrop-blur-md',
    danger:
      'bg-rose-500/10 text-rose-300 border border-rose-500/30 hover:bg-rose-500 hover:text-white hover:border-rose-500 hover:shadow-[0_0_20px_rgba(244,63,94,0.3)] focus:ring-rose-500',
    ghost:
      'text-slate-400 hover:text-white hover:bg-slate-900 border border-transparent focus:ring-slate-850',
  };

  const sizes = {
    sm: 'px-3.5 py-2 text-xs gap-1.5',
    md: 'px-4.5 py-2.5 text-sm gap-2',
    lg: 'px-6 py-3.5 text-base gap-2.5',
  };

  return (
    <button
      ref={ref}
      type={type}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
});

Button.displayName = 'Button';

export default Button;
