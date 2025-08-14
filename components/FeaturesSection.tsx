import { MessageSquare, BookOpen, Calculator, Clock, Users, Shield } from 'lucide-react';

export function FeaturesSection() {
  const features = [
    {
      icon: MessageSquare,
      title: "Tư vấn tức thì",
      description: "Trả lời câu hỏi ngay lập tức, không cần chờ đợi"
    },
    {
      icon: BookOpen,
      title: "Thông tin chương trình",
      description: "Chi tiết về tất cả ngành học, môn học và chương trình đào tạo"
    },
    {
      icon: Calculator,
      title: "Tính học phí",
      description: "Hỗ trợ tính toán học phí, học bổng và các khoản chi phí"
    },
    {
      icon: Clock,
      title: "Lịch tuyển sinh",
      description: "Cập nhật lịch thi, lịch nộp hồ sơ và các thông tin quan trọng"
    },
    {
      icon: Users,
      title: "Kết nối tư vấn viên",
      description: "Chuyển tiếp đến tư vấn viên chuyên nghiệp khi cần thiết"
    },
    {
      icon: Shield,
      title: "Bảo mật thông tin",
      description: "Đảm bảo an toàn và bảo mật thông tin cá nhân"
    }
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Tính năng nổi bật
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            FPT Bee Bot được trang bị những tính năng thông minh nhất để hỗ trợ bạn trong quá trình tìm hiểu và đăng ký học tại FPT
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}