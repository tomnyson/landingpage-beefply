import { Award, Users, BookOpen, Briefcase } from 'lucide-react';

export function AboutSection() {
  const stats = [
    { icon: Award, number: "97,7%", label: "Sinh viên có việc làm" },
    { icon: Users, number: "2000+", label: "Doanh nghiệp đối tác" },
    { icon: BookOpen, number: "40.000", label: "Sinh viên & Cựu sinh viên" },
    { icon: Briefcase, number: "11 Cơ sở ", label: "Đào tạo toàn quốc" }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Về Cao đẳng FPT Polytechnic
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Trường Cao đẳng FPT Polytechnic là trường đào tạo trong lòng doanh nghiệp với đa ngành nghề, đa lĩnh vực. FPT Polytechnic ra đời với mong muốn đem đến cho người học những giá trị đào tạo thực tế đúng với triết lý “Thực học – Thực nghiệp
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-600 rounded-full mt-2"></div>
                <p className="text-gray-600">Ngành học đa dạng, bám sát thị trường</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-600 rounded-full mt-2"></div>
                <p className="text-gray-600">Với 70% thời gian học là thực hành </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-600 rounded-full mt-2"></div>
                <p className="text-gray-600">Thời gian học chỉ 2 năm với 6 học kỳ, lộ trình học rõ ràng </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-600 rounded-full mt-2"></div>
                <p className="text-gray-600">Môi trường học tập năng động, cơ sở vật chất hiện đại </p>
              </div>
            </div>
            
            <a 
              href="https://caodang.fpt.edu.vn/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-block bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors"
            >
              Tìm hiểu thêm về FPT Polytechnic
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