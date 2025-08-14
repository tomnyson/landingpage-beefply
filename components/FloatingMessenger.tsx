import { useState } from 'react';
import { MessageCircle, X, Phone, Mail, MapPin, Send, MessageSquare } from 'lucide-react';

// Zalo Icon Component
const ZaloIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.958 9.958 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm4.5 13.5c-.828 0-1.5-.672-1.5-1.5s.672-1.5 1.5-1.5 1.5.672 1.5 1.5-.672 1.5-1.5 1.5zm-3-3c-.828 0-1.5-.672-1.5-1.5S12.672 9.5 13.5 9.5s1.5.672 1.5 1.5-.672 1.5-1.5 1.5zm-3 0c-.828 0-1.5-.672-1.5-1.5S9.672 9.5 10.5 9.5s1.5.672 1.5 1.5-.672 1.5-1.5 1.5zm-3 3c-.828 0-1.5-.672-1.5-1.5S6.672 12.5 7.5 12.5s1.5.672 1.5 1.5-.672 1.5-1.5 1.5z"/>
  </svg>
);

// Facebook Messenger Icon Component
const MessengerIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.36 2 2 6.13 2 11.7c0 2.93 1.17 5.54 3 7.27V22l3.09-1.69c.81.22 1.67.34 2.56.34 5.64 0 10.22-4.13 10.22-9.65S17.64 2 12 2zm1.08 12.93l-2.54-2.71L6.42 14.5l5.42-5.73 2.54 2.71 4.12-2.28-5.42 5.73z"/>
  </svg>
);

export function FloatingMessenger() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');

  const toggleChat = () => setIsOpen(!isOpen);

  const handleSendMessage = () => {
    if (message.trim()) {
      // Redirect to WhatsApp with the message
      const whatsappUrl = `https://wa.me/84243001866?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');
      setMessage('');
    }
  };

  const quickActions = [
    {
      icon: ZaloIcon,
      text: 'Chat qua Zalo',
      action: () => window.open('https://zalo.me/84243001866', '_blank'),
      color: 'text-blue-500',
    },
    {
      icon: MessengerIcon,
      text: 'Facebook Messenger',
      action: () => window.open('https://m.me/fpt.poly', '_blank'),
      color: 'text-blue-600',
    },
    {
      icon: MessageSquare,
      text: 'WhatsApp',
      action: () => window.open('https://wa.me/84243001866', '_blank'),
      color: 'text-green-500',
    },
    {
      icon: Phone,
      text: 'Gọi điện tư vấn',
      action: () => window.open('tel:024-7300-1866'),
      color: 'text-orange-500',
    },
    {
      icon: Mail,
      text: 'Gửi email',
      action: () => window.open('mailto:tuyensinh@fpt.edu.vn?subject=Tư vấn tuyển sinh&body=Xin chào, tôi muốn được tư vấn về chương trình học tại FPT College.'),
      color: 'text-red-500',
    },
    {
      icon: MapPin,
      text: 'Xem địa chỉ',
      action: () => window.open('https://maps.google.com/?q=Cao+đẳng+FPT+Hà+Nội,+Km29+Đại+lộ+Thăng+Long,+Thạch+Hoà,+Thạch+Thất,+Hà+Nội', '_blank'),
      color: 'text-purple-500',
    },
  ];

  return (
    <>
      {/* Floating Chat Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={toggleChat}
          className={`w-14 h-14 rounded-full shadow-lg transition-all duration-300 flex items-center justify-center ${
            isOpen 
              ? 'bg-red-500 hover:bg-red-600' 
              : 'bg-orange-500 hover:bg-orange-600 animate-pulse'
          }`}
        >
          {isOpen ? (
            <X className="w-6 h-6 text-white" />
          ) : (
            <MessageCircle className="w-6 h-6 text-white" />
          )}
        </button>

        {/* Notification Badge */}
        {!isOpen && (
          <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
            <span className="text-xs text-white font-bold">1</span>
          </div>
        )}
      </div>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-80 bg-white rounded-lg shadow-2xl border z-50 max-h-[32rem] flex flex-col">
          {/* Header */}
          <div className="bg-orange-500 text-white p-4 rounded-t-lg">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold">FPT Bee Bot</h3>
                <p className="text-xs opacity-90">Tư vấn tuyển sinh 24/7</p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="p-4 border-b max-h-64 overflow-y-auto">
            <p className="text-sm text-gray-600 mb-3">Chọn cách liên hệ:</p>
            <div className="space-y-2">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={action.action}
                  className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors text-left border border-gray-100 hover:border-gray-200"
                >
                  <action.icon className={`w-5 h-5 ${action.color}`} />
                  <span className="text-sm text-gray-700">{action.text}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Message Input */}
          <div className="p-4">
            <p className="text-sm text-gray-600 mb-2">Hoặc gửi tin nhắn:</p>
            <div className="flex space-x-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Nhập tin nhắn của bạn..."
                className="flex-1 px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              />
              <button
                onClick={handleSendMessage}
                className="bg-orange-500 text-white p-2 rounded-lg hover:bg-orange-600 transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Message Templates */}
          <div className="p-4 pt-0">
            <p className="text-xs text-gray-500 mb-2">Tin nhắn nhanh:</p>
            <div className="flex flex-wrap gap-2">
              {[
                'Tư vấn ngành học phù hợp',
                'Hỏi về học phí và học bổng',
                'Quy trình nhập học 2024',
                'Cơ sở vật chất trường',
                'Cơ hội việc làm sau tốt nghiệp'
              ].map((template, index) => (
                <button
                  key={index}
                  onClick={() => setMessage(template)}
                  className="px-3 py-1 bg-gray-100 text-xs text-gray-600 rounded-full hover:bg-orange-100 hover:text-orange-700 transition-colors"
                >
                  {template}
                </button>
              ))}
            </div>
          </div>

          {/* Contact Info Footer */}
          <div className="bg-gray-50 p-3 rounded-b-lg border-t">
            <div className="text-xs text-gray-600 space-y-1">
              <div className="flex items-center space-x-2">
                <Phone className="w-3 h-3" />
                <span>024 7300 1866</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-3 h-3" />
                <span>caodang@fpt.edu.vn</span>
              </div>
              <p className="text-orange-600 font-medium">Tư vấn 24/7 - Miễn phí</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
