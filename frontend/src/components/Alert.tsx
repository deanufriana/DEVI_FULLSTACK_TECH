interface AlertProps {
  type: 'error' | 'success' | 'info' | 'warning';
  message: string;
  className?: string;
}

const Alert = ({ type, message, className = '' }: AlertProps) => {
  const getAlertClasses = () => {
    switch (type) {
      case 'error':
        return 'bg-red-50 text-red-800';
      case 'success':
        return 'bg-green-50 text-green-800';
      case 'info':
        return 'bg-blue-50 text-blue-800';
      case 'warning':
        return 'bg-yellow-50 text-yellow-800';
      default:
        return 'bg-gray-50 text-gray-800';
    }
  };

  return (
    <div className={`rounded-md p-4 ${getAlertClasses()} ${className}`}>
      <div className="text-sm">{message}</div>
    </div>
  );
};

export default Alert;

