interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'text' | 'text-indigo' | 'text-yellow' | 'text-red';
  fullWidth?: boolean;
  loading?: boolean;
  children: React.ReactNode;
}

const Button = ({
  variant = 'primary',
  fullWidth = false,
  loading = false,
  children,
  className = '',
  disabled,
  ...props
}: ButtonProps) => {
  const getVariantClasses = () => {
    switch (variant) {
      case 'primary':
        return 'bg-indigo-600 text-white hover:bg-indigo-700 focus:ring-indigo-500';
      case 'secondary':
        return 'bg-gray-300 text-gray-700 hover:bg-gray-400 focus:ring-gray-500';
      case 'danger':
        return 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500';
      case 'text':
        return 'text-gray-700 hover:text-gray-900 bg-transparent';
      case 'text-indigo':
        return 'text-indigo-600 hover:text-indigo-900 bg-transparent';
      case 'text-yellow':
        return 'text-yellow-600 hover:text-yellow-900 bg-transparent';
      case 'text-red':
        return 'text-red-600 hover:text-red-900 bg-transparent';
      default:
        return 'bg-indigo-600 text-white hover:bg-indigo-700 focus:ring-indigo-500';
    }
  };

  const baseClasses = 'px-4 py-2 rounded-md text-sm font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50';
  const widthClass = fullWidth ? 'w-full flex justify-center' : '';
  const combinedClasses = `${baseClasses} ${getVariantClasses()} ${widthClass} ${className}`.trim();

  return (
    <button
      className={combinedClasses}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? 'Loading...' : children}
    </button>
  );
};

export default Button;

