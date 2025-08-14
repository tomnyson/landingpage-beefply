import { useState, useEffect } from 'react';
import { MapPin, ChevronLeft, ChevronRight } from 'lucide-react';

export function CampusSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const campuses = [
    {
      name: "Cơ sở Hà Nội",
      address: "VPTS: Công Ứng, Tòa nhà FPT Polytechnic, 13 Trịnh Văn Bô, Phường Xuân Phương, TP Hà Nội",
      address2: "Km12 Cầu Diễn, Phường Phúc Diễn, TP Hà Nội"
    },
    {
      name: "Cơ sở Thái Nguyên",
      address: "Tòa nhà FPT Polytechnic, đường đê Mỏ Bạch, tổ 10, Phường Quyết Thắng, Tỉnh Thái Nguyên"
    },
    {
      name: "Cơ sở Hải Phòng",
      address: "V116 Cát Bi, Phường Hải An, TP Hải Phòng"
    },
    {
      name: "Cơ sở Hà Nam",
      address: "VPTS Hợp tác giáo dục FPT, Unischool, Khu Đại học Nam Cao, Phường Duy Hoàng, Tỉnh Ninh Bình"
    },
    {
      name: "Cơ sở Thanh Hóa",
      address: "Tòa Beta, Tổ hợp giáo dục FPT, Đại lộ Võ Nguyên Giáp, Phường Quảng Phú, Tỉnh Thanh Hóa"
    },
    {
      name: "Cơ sở Hồ Chí Minh",
      address: "VPTS: Tòa nhà QTSC9 (Toà T), đường Tô Ký, Phường Trung Mỹ Tây, TP HCM"
    },
    {
      name: "Cơ sở Đà Nẵng",
      address: "VPTS: 219 Nguyễn Sinh Sắc, Phường Hòa Khánh, TP Đà Nẵng"
    },
    {
      name: "Cơ sở Quy Nhơn",
      address: "910/7A Thanh Niên, Phường Quy Nhơn, Tỉnh Gia Lai"
    },
    {
      name: "Cơ sở Tây Nguyên",
      address: "P3005a đường Hà Huy Tập, Phường Tân An, Tỉnh Đắk Lắk"
    },
    {
      name: "Cơ sở Đồng Nai",
      address: "VPTS: 92/10 Đồng Khởi, Phường Tân Phong, TP Biên Hòa, Tỉnh Đồng Nai"
    },
    {
      name: "Cơ sở Cần Thơ",
      address: "VPTS: FPT Polytechnic Cần Thơ, 600 Nguyễn Văn Cừ, An Bình, Ninh Kiều, Cần Thơ"
    },
    {
      name: "Cơ sở Nha Trang",
      address: "VPTS: 57 Nguyễn Đình Chiểu, Phường Vĩnh Nguyên, TP Nha Trang, Tỉnh Khánh Hòa"
    }
  ];

  const itemsPerSlide = 4;
  const totalSlides = Math.ceil(campuses.length / itemsPerSlide);

  // Auto-play functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 4000); // Change slide every 4 seconds

    return () => clearInterval(interval);
  }, [totalSlides]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const getCurrentCampuses = () => {
    const startIndex = currentSlide * itemsPerSlide;
    return campuses.slice(startIndex, startIndex + itemsPerSlide);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-orange-50 to-yellow-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Hệ thống cơ sở toàn quốc
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Với 12 cơ sở trên toàn quốc, FPT Polytechnic luôn gần gũi và sẵn sàng đồng hành cùng bạn trong hành trình học tập
          </p>
        </div>

        <div className="relative">
          {/* Campus Cards */}
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {Array.from({ length: totalSlides }).map((_, slideIndex) => (
                <div key={slideIndex} className="w-full flex-shrink-0">
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {campuses
                      .slice(slideIndex * itemsPerSlide, (slideIndex + 1) * itemsPerSlide)
                      .map((campus, index) => (
                        <div 
                          key={index} 
                          className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-orange-100 h-48 flex flex-col"
                        >
                          <h3 className="text-lg font-bold text-orange-600 mb-3 flex items-center">
                            <MapPin className="w-5 h-5 mr-2 flex-shrink-0" />
                            {campus.name}
                          </h3>
                          <div className="flex-1 flex flex-col justify-start space-y-2">
                            <p className="text-gray-700 text-sm leading-relaxed">
                              {campus.address}
                            </p>
                            {campus.address2 && (
                              <p className="text-gray-700 text-sm leading-relaxed">
                                {campus.address2}
                              </p>
                            )}
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow duration-200 border border-orange-100"
          >
            <ChevronLeft className="w-6 h-6 text-orange-600" />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow duration-200 border border-orange-100"
          >
            <ChevronRight className="w-6 h-6 text-orange-600" />
          </button>

          {/* Slide Indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                  index === currentSlide ? 'bg-orange-600' : 'bg-orange-200'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">
            Tìm hiểu thêm về cơ sở gần bạn nhất hoặc liên hệ trực tiếp với chúng tôi
          </p>
          <a 
            href="https://chatgpt.com/g/g-684a7d4f05d081919c74336c8841194b-simi-bee-fpoly"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-orange-600 text-white px-8 py-3 rounded-lg hover:bg-orange-700 transition-colors"
          >
            Tư vấn cơ sở phù hợp
          </a>
        </div>
      </div>
    </section>
  );
}
