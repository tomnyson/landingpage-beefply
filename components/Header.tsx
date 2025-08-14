import { FPTLogo } from './FPTLogo';
import { MessageCircle, Phone, Mail, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

interface HeaderProps {
  onPrivacyClick?: () => void;
}

export function Header({ onPrivacyClick }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <FPTLogo size="md" />
            <div>
              <h1 className="text-xl font-bold text-orange-600">FPT Bee Bot</h1>
              <p className="text-sm text-gray-600">Tư vấn tuyển sinh thông minh</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#features" className="text-gray-600 hover:text-orange-600 transition-colors">Tính năng</a>
            <a href="#about" className="text-gray-600 hover:text-orange-600 transition-colors">Về FPT</a>
            <a href="#contact" className="text-gray-600 hover:text-orange-600 transition-colors">Liên hệ</a>
            <Link 
              to="/privacy"
              className="text-gray-600 hover:text-orange-600 transition-colors flex items-center space-x-1"
            >
              <Shield className="w-4 h-4" />
              <span>Bảo mật</span>
            </Link>
            <a 
              href="https://chatgpt.com/g/g-684a7d4f05d081919c74336c8841194b-simi-bee-fpoly"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors flex items-center space-x-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat ngay</span>
            </a>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <a 
              href="https://chatgpt.com/g/g-684a7d4f05d081919c74336c8841194b-simi-bee-fpoly"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-orange-600 text-white px-3 py-2 rounded-lg hover:bg-orange-700 transition-colors inline-block"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}