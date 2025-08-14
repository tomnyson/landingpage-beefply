import { ImageWithFallback } from './figma/ImageWithFallback';

interface FPTLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export function FPTLogo({ className = "", size = 'md' }: FPTLogoProps) {
  const sizeClasses = {
    sm: 'h-8 w-auto',
    md: 'h-10 w-auto',
    lg: 'h-12 w-auto',
    xl: 'h-16 w-auto'
  };

  return (
    <ImageWithFallback
      src="https://cdn.haitrieu.com/wp-content/uploads/2023/05/Logo-Truong-Cao-dang-FPT-Polytechnic.png"
      alt="Logo Trường Cao đẳng FPT Polytechnic Polytechnic"
      className={`${sizeClasses[size]} ${className}`}
    />
  );
}