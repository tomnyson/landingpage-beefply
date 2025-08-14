import { ImageWithFallback } from './figma/ImageWithFallback';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export function LogoIcon({ className = "", size = 'md' }: LogoProps) {
  const sizeClasses = {
    sm: 'h-8 w-auto',
    md: 'h-10 w-auto',
    lg: 'h-12 w-auto',
    xl: 'h-16 w-auto'
  };

  return (
    <ImageWithFallback
      src="../src/assets/logo.jpg"
      alt="Logo Trường Cao đẳng FPT Polytechnic Polytechnic"
      className={`${sizeClasses[size]} ${className}`}
    />
  );
}