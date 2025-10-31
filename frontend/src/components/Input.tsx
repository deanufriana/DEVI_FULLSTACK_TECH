interface InputProps {
  id: string;
  name: string;
  type?: 'text' | 'email' | 'password' | 'tel';
  label?: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  autoComplete?: string;
  rounded?: 'none' | 'top' | 'bottom' | 'all';
  showLabel?: boolean;
  disabled?: boolean;
}

const Input = ({
  id,
  name,
  type = 'text',
  label,
  placeholder,
  value,
  onChange,
  required = false,
  autoComplete,
  rounded = 'all',
  showLabel = false,
  disabled = false,
}: InputProps) => {
  const getRoundedClasses = () => {
    switch (rounded) {
      case 'top':
        return 'rounded-t-md rounded-b-none';
      case 'bottom':
        return 'rounded-b-md rounded-t-none';
      case 'none':
        return 'rounded-none';
      default:
        return 'rounded-md';
    }
  };

  const baseInputClasses = `appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 ${getRoundedClasses()} focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm`;
  const inputClasses = disabled 
    ? `${baseInputClasses} bg-gray-50`
    : `${baseInputClasses} shadow-sm`;

  return (
    <div>
      <label htmlFor={id} className={showLabel ? 'block text-sm font-medium text-gray-700 mb-1' : 'sr-only'}>
        {label || placeholder}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        disabled={disabled}
        className={inputClasses}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  );
};

export default Input;

