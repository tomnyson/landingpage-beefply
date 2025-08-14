import { MapPin, Phone, Mail, Facebook, Youtube, Linkedin, Shield } from 'lucide-react';
import { FPTLogo } from './FPTLogo';
import { Link } from 'react-router-dom';

interface FooterProps {
  onPrivacyClick?: () => void;
}

export function Footer({ onPrivacyClick }: FooterProps) {
  return (
    <footer id="contact" className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <FPTLogo size="md" className="brightness-0 invert" />
              <div>
                <h3 className="text-xl font-bold text-orange-400">FPT Bee Bot</h3>
                <p className="text-gray-400">Tư vấn tuyển sinh thông minh</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6">
              Chatbot AI hỗ trợ tư vấn tuyển sinh 24/7 của Cao đẳng FPT. 
              Giải đáp mọi thắc mắc về chương trình học, học phí và quy trình nhập học.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://www.facebook.com/fpt.poly"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center hover:bg-orange-700 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="https://www.youtube.com/@FPTPoly"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center hover:bg-orange-700 transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Liên kết nhanh</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="https://caodang.fpt.edu.vn/" className="hover:text-orange-400 transition-colors">Về FPT</a></li>
              <li><a href="https://caodang.fpt.edu.vn/nganh-hoc/" className="hover:text-orange-400 transition-colors">Chương trình đào tạo</a></li>
              <li><a href="https://caodang.fpt.edu.vn/tuyen-sinh-cao-dang-xet-tuyen" className="hover:text-orange-400 transition-colors">Tuyển sinh</a></li>
              <li><a href="https://caodang.fpt.edu.vn/tuyen-sinh/hoc-phi/hoc-phi.html" className="hover:text-orange-400 transition-colors">Học phí</a></li>
              <li><a href="https://caodang.fpt.edu.vn/category/tin-tuc-poly" className="hover:text-orange-400 transition-colors">Tin tức</a></li>
              <li>
                <Link 
                  to="/privacy"
                  className="hover:text-orange-400 transition-colors flex items-center space-x-1"
                >
                  <Shield className="w-4 h-4" />
                  <span>Chính sách bảo mật</span>
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Thông tin liên hệ</h4>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-orange-400 mt-1" />
                <p>Cao đẳng FPT Hà Nội<br />Km29 Đại lộ Thăng Long, Thạch Hoà, Thạch Thất, Hà Nội</p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-orange-400" />
                <p>024 7300 1866</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-orange-400" />
                <p>caodang@fpt.edu.vn</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Cao đẳng FPT. Tất cả quyền được bảo lưu.</p>
        </div>
      </div>
    </footer>
  );
}