import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  isLoading?: boolean;
  theme?: 'noel' | 'tet';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  isLoading, 
  theme = 'tet',
  className = '',
  ...props 
}) => {
  
  const baseStyles = "inline-flex items-center justify-center px-4 py-2 rounded-lg font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const themeColors = {
    noel: {
      primary: "bg-green-700 hover:bg-green-800 text-white focus:ring-green-500",
      secondary: "bg-red-700 hover:bg-red-800 text-white focus:ring-red-500",
      outline: "border-2 border-green-700 text-green-700 hover:bg-green-50",
      ghost: "text-green-700 hover:bg-green-50"
    },
    tet: {
      primary: "bg-red-600 hover:bg-red-700 text-white focus:ring-red-500",
      secondary: "bg-yellow-500 hover:bg-yellow-600 text-white focus:ring-yellow-400",
      outline: "border-2 border-red-600 text-red-600 hover:bg-red-50",
      ghost: "text-red-600 hover:bg-red-50"
    }
  };

  const selectedTheme = themeColors[theme];
  
  let variantStyles = selectedTheme.primary;
  if (variant === 'secondary') variantStyles = selectedTheme.secondary;
  if (variant === 'outline') variantStyles = selectedTheme.outline;
  if (variant === 'ghost') variantStyles = selectedTheme.ghost;

  return (
    <button 
      className={`${baseStyles} ${variantStyles} ${className}`}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? (
        <>
          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Đang tạo...
        </>
      ) : children}
    </button>
  );
};
