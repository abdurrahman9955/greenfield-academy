import { Loader2 } from "lucide-react";
import { useTheme } from "@/app/context/ThemeContext";

export const Button = ({ 
  
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  isLoading = false, 
  icon, 
  ...props 

}: any) => {
  
  const { theme } = useTheme();
  
  const base = 
  "inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none rounded-lg";
 
  const variants = {
    primary: "bg-emerald-600 text-white hover:bg-emerald-700",

    secondary: theme === 'dark'
      ? "bg-zinc-700 text-zinc-200 hover:bg-zinc-600"
      : "bg-zinc-100 text-zinc-900 hover:bg-zinc-200",

    outline: theme === 'dark'
      ? "border border-zinc-700 text-zinc-300 hover:bg-zinc-800"
      : "border border-zinc-300 text-zinc-700 hover:bg-zinc-50",

    ghost: theme === 'dark'
      ? "text-zinc-300 hover:bg-zinc-800"
      : "text-zinc-700 hover:bg-zinc-100",

    danger: "bg-red-600 text-white hover:bg-red-700",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base"
  };
  
  return (
    <button className={`${base} ${variants[variant as keyof typeof variants]} 
    ${sizes[size as keyof typeof sizes]} ${className}`} disabled={isLoading || props.disabled} {...props}>
      {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
      {!isLoading && icon && <span className="mr-2">{icon}</span>}
      {children}
    </button>
  );
};

