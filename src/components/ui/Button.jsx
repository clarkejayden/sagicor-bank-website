export function Button({ children, variant = 'primary', className = '', type = 'button', ...props }) {
  const variants = {
    primary: 'btn-primary',
    outline: 'btn-outline',
    teal: 'btn-teal',
    ghost: 'inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-lg text-primary hover:bg-primary/10 font-medium transition-colors',
    danger: 'inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-700 transition-colors',
  };

  return (
    <button type={type} className={`${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
