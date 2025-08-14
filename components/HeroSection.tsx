import { MessageCircle, Sparkles, Clock, Users } from 'lucide-react';
import { FPTLogo } from './FPTLogo';
import { BeeIcon } from './BeeIcon';
import { LogoIcon } from './LogoIcon'

export function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-orange-50 via-yellow-50 to-amber-50 py-20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <LogoIcon size="lg" />
              <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm">AI Chatbot</span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Tư vấn tuyển sinh
              <span className="text-orange-600"> thông minh</span> như ong thợ
            </h1>

            <p className="text-xl text-gray-600 mb-8">
              Bee FPoly - Chatbot AI hỗ trợ tư vấn tuyển sinh 24/7, giải đáp mọi thắc mắc về
              chương trình đào tạo, học phí, và quy trình nhập học tại Cao đẳng FPT Polytechnic.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <a
                href="https://chatgpt.com/g/g-684a7d4f05d081919c74336c8841194b-simi-bee-fpoly"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-orange-600 text-white px-8 py-4 rounded-lg hover:bg-orange-700 transition-colors flex items-center justify-center space-x-3"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Bắt đầu tư vấn</span>
              </a>
            </div>

            <div className="grid grid-cols-3 gap-6 text-center">
              <div>
                <div className="flex items-center justify-center mb-2">
                  <Clock className="w-6 h-6 text-orange-600" />
                </div>
                <p className="text-2xl font-bold text-gray-900">24/7</p>
                <p className="text-sm text-gray-600">Hỗ trợ liên tục</p>
              </div>
              <div>
                <div className="flex items-center justify-center mb-2">
                  <Sparkles className="w-6 h-6 text-orange-600" />
                </div>
                <p className="text-2xl font-bold text-gray-900">AI</p>
                <p className="text-sm text-gray-600">Thông minh</p>
              </div>
              <div>
                <div className="flex items-center justify-center mb-2">
                  <Users className="w-6 h-6 text-orange-600" />
                </div>
                <p className="text-2xl font-bold text-gray-900">1000+</p>
                <p className="text-sm text-gray-600">Học sinh đã tư vấn</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl p-8 transform rotate-3">
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <BeeIcon className="mt-1" />
                  <div className="bg-orange-100 rounded-lg p-3 flex-1">
                    <p className="text-gray-800">Chào bạn! Mình là Bee FPoly. Bạn muốn tìm hiểu thông tin gì về Cao đẳng FPT Polytechnic?</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 justify-end">
                  <div className="bg-blue-500 text-white rounded-lg p-3 max-w-xs">
                    <p>Mình muốn tìm hiểu về ngành Lập trình máy tính của trường.</p>
                  </div>
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">B</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <BeeIcon className="mt-1" />
                  <div className="bg-orange-100 rounded-lg p-3 flex-1">
                    <p className="text-gray-800">Ngành Lập trình máy tính tại FPT Polytechnic gồm 5 chuyên ngành: Lập trình Web, Lập trình Mobile, Lập trình Game, Phát triển phần mềm, Lập trình ứng dụng Trí tuệ nhân tạo. Bạn có muốn mình gửi thông tin chi tiết về chương trình học không?</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <input
                  type="text"
                  placeholder="Nhập câu hỏi của bạn..."
                  className="flex-1 bg-transparent border-none outline-none"
                />
                <button className="bg-orange-600 text-white p-2 rounded-lg">
                  <MessageCircle className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}