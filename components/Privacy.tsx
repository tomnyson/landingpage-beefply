import { ArrowLeft, Shield, Mail } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

interface PrivacyProps {
  onBack?: () => void;
}

export function Privacy({ onBack }: PrivacyProps) {
  const navigate = useNavigate();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with back button */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center h-16">
            <button 
              onClick={handleBack}
              className="flex items-center space-x-2 text-gray-600 hover:text-orange-600 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Quay lại</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="bg-white rounded-lg shadow-sm p-8">
          <div className="flex items-center space-x-3 mb-6">
            <Shield className="w-8 h-8 text-orange-600" />
            <h1 className="text-3xl font-bold text-gray-900">
              Chính sách bảo mật – Gửi thông tin đến N8N/Make
            </h1>
          </div>

          <div className="space-y-4 mb-8">
            <p><strong>Phiên bản:</strong> 1.0.1</p>
            <p><strong>Ngày cập nhật:</strong> [14/08/2025]</p>
            <p><strong>Webhook URL:</strong> <code className="bg-gray-100 px-2 py-1 rounded text-sm font-mono">https://n8n.beefpoly.com/webhook/6b55bf72-da0c-4ddc-bb5f-a984e358b44d</code></p>
          </div>

          <div className="space-y-8">
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Mục đích thu thập dữ liệu</h2>
              <p className="text-gray-700 mb-4">Thông tin bạn cung cấp sẽ được sử dụng <strong>duy nhất</strong> để:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>Lưu trữ vào Google Sheet phục vụ mục đích thống kê hoặc xử lý dữ liệu nội bộ.</li>
                <li>Không dùng để quảng cáo, tiếp thị lại hoặc chia sẻ với bên thứ ba ngoài hệ thống đã định nghĩa.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Loại dữ liệu được thu thập</h2>
              <p className="text-gray-700 mb-4">Hệ thống sẽ thu thập các thông tin sau:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>Họ tên (<code className="bg-gray-100 px-1 py-0.5 rounded text-sm font-mono">hoTen</code>)</li>
                <li>Số điện thoại (<code className="bg-gray-100 px-1 py-0.5 rounded text-sm font-mono">soDienThoai</code>)</li>
                <li>Ngày sinh (<code className="bg-gray-100 px-1 py-0.5 rounded text-sm font-mono">ngaySinh</code>)</li>
                <li>Địa chỉ (<code className="bg-gray-100 px-1 py-0.5 rounded text-sm font-mono">diaChi</code>)</li>
                <li>Đồng ý gửi thông tin (<code className="bg-gray-100 px-1 py-0.5 rounded text-sm font-mono">chapNhanGuiThongTin</code>)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Bảo mật dữ liệu</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>Dữ liệu được truyền qua HTTPS đến webhook của Make/N8N đảm bảo an toàn khi truyền tải.</li>
                <li>Dữ liệu sẽ chỉ được lưu trữ trong Google Sheets được kiểm soát bởi quản trị viên hệ thống.</li>
                <li>Không chia sẻ dữ liệu cho bên thứ ba nếu không có sự đồng ý của người dùng.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Quyền của người dùng</h2>
              <p className="text-gray-700 mb-4">Người dùng có quyền:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>Yêu cầu cập nhật, chỉnh sửa hoặc xóa thông tin đã gửi.</li>
                <li>Rút lại sự đồng ý gửi thông tin bất cứ lúc nào bằng cách liên hệ với chúng tôi.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Liên hệ</h2>
              <p className="text-gray-700 mb-4">Nếu bạn có bất kỳ câu hỏi nào liên quan đến bảo mật dữ liệu, vui lòng liên hệ:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>
                  <strong>Email:</strong>{' '}
                  <a href="mailto:beefpoly@gmail.com" className="text-orange-600 hover:text-orange-700 underline">
                   beefpoly@gmail.com
                  </a>
                </li>
                <li><strong>Đơn vị phụ trách:</strong> beefpoly@gmail.com</li>
                <li>
                  <strong>Hotline:</strong> 0775 275 423
                </li>
              </ul>
            </section>

            <div className="bg-blue-50 border-l-4 border-blue-400 p-6 mt-8">
              <div className="flex items-start space-x-3">
                <Shield className="w-6 h-6 text-blue-600 mt-1" />
                <p className="text-blue-800">
                  <em>🛡️ Chúng tôi cam kết bảo vệ thông tin của bạn và tuân thủ các nguyên tắc bảo mật theo quy định của pháp luật hiện hành.</em>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}