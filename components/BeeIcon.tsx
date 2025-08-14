import { Zap } from 'lucide-react';

export function BeeIcon({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <Zap className="w-8 h-8 text-yellow-500 transform rotate-45" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-2 h-2 bg-black rounded-full"></div>
      </div>
    </div>
  );
}