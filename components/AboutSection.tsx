import { Award, Users, BookOpen, Briefcase } from 'lucide-react';

export function AboutSection() {
  const stats = [
    { icon: Award, number: "25+", label: "Năm kinh nghiệm" },
    { icon: Users, number: "50,000+", label: "Sinh viên đã tốt nghiệp" },
    { icon: BookOpen, number: "30+", label: "Chương trình đào tạo" },
    { icon: Briefcase, number: "85%", label: "Tỷ lệ có việc làm" }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Về Cao đẳng FPT
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Cao đẳng FPT là một trong những cơ sở giáo dục hàng đầu Việt Nam trong lĩnh vực 
              công nghệ thông tin, kinh doanh và thiết kế. Với hơn 25 năm kinh nghiệm, chúng tôi 
              tự hào đào tạo những thế hệ kỹ sư tài năng phục vụ cho sự phát triển của đất nước.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-600 rounded-full mt-2"></div>
                <p className="text-gray-600">Chương trình đào tạo theo chuẩn quốc tế</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-600 rounded-full mt-2"></div>
                <p className="text-gray-600">Đội ngũ giảng viên giàu kinh nghiệm thực tế</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-600 rounded-full mt-2"></div>
                <p className="text-gray-600">Cơ sở vật chất hiện đại, phòng lab tiên tiến</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-600 rounded-full mt-2"></div>
                <p className="text-gray-600">Hỗ trợ việc làm và thực tập tại các doanh nghiệp lớn</p>
              </div>
            </div>
            
            <a 
              href="https://caodang.fpt.edu.vn/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-block bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors"
            >
              Tìm hiểu thêm về FPT
            </a>
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-lg">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-6 h-6 text-orange-600" />
                </div>
                <p className="text-2xl font-bold text-gray-900 mb-2">{stat.number}</p>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}