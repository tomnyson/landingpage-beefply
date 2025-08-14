import { MessageCircle, ArrowRight, Smartphone } from 'lucide-react';
import { FPTLogo } from './FPTLogo';

export function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-r from-orange-600 to-amber-600">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <FPTLogo size="xl" className="mx-auto mb-6 brightness-0 invert" />
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Sẵn sàng khám phá tương lai cùng FPT?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Hãy để FPT Bee Bot hướng dẫn bạn tìm ra chương trình học phù hợp nhất. 
            Bắt đầu cuộc trò chuyện ngay hôm nay!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a 
              href="https://chatgpt.com/g/g-684a7d4f05d081919c74336c8841194b-simi-bee-fpoly"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-orange-600 px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center space-x-3"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Chat với Bee Bot</span>
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-3xl font-bold mb-2">2 phút</p>
              <p className="opacity-90">Thời gian trung bình để có câu trả lời</p>
            </div>
            <div>
              <p className="text-3xl font-bold mb-2">24/7</p>
              <p className="opacity-90">Hỗ trợ mọi lúc, mọi nơi</p>
            </div>
            <div>
              <p className="text-3xl font-bold mb-2">100%</p>
              <p className="opacity-90">Miễn phí tư vấn</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}