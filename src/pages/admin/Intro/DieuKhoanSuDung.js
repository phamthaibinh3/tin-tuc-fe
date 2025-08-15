import React from "react";
import Header from "../../../component/Header";
import Footer from "../../../component/Footer";

export default function DieuKhoanSuDung() {
  return (
    <div className="bg-gray-50 text-gray-800">
      {/* Header */}
      <Header />
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-10 shadow-lg">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl font-extrabold mb-3">Điều Khoản Sử Dụng</h1>
          <p className="text-lg text-indigo-100">
            Vui lòng đọc kỹ các điều khoản trước khi sử dụng dịch vụ của chúng tôi.
          </p>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-6 py-12 space-y-12 leading-relaxed">
        
        {/* Giới thiệu */}
        <section>
          <h2 className="text-2xl font-bold text-indigo-700 mb-3">1. Giới thiệu</h2>
          <p>
            Các Điều khoản Sử dụng này điều chỉnh việc bạn truy cập và sử dụng website 
            cũng như các dịch vụ của chúng tôi. Khi truy cập hoặc sử dụng dịch vụ, bạn đồng ý tuân thủ 
            đầy đủ các điều khoản này.
          </p>
        </section>

        {/* Chấp nhận điều khoản */}
        <section>
          <h2 className="text-2xl font-bold text-indigo-700 mb-3">2. Chấp nhận điều khoản</h2>
          <p>
            Bằng việc sử dụng dịch vụ, bạn xác nhận đã đọc, hiểu và đồng ý bị ràng buộc 
            bởi các điều khoản này. Nếu bạn không đồng ý, vui lòng ngừng sử dụng dịch vụ ngay lập tức.
          </p>
        </section>

        {/* Quyền và nghĩa vụ của người dùng */}
        <section>
          <h2 className="text-2xl font-bold text-indigo-700 mb-3">3. Quyền và nghĩa vụ của người dùng</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>Sử dụng dịch vụ đúng mục đích, tuân thủ pháp luật.</li>
            <li>Không can thiệp, phá hoại hoặc làm gián đoạn hoạt động của hệ thống.</li>
            <li>Chịu trách nhiệm về mọi thông tin, nội dung bạn đăng tải.</li>
          </ul>
        </section>

        {/* Quyền và trách nhiệm của chúng tôi */}
        <section>
          <h2 className="text-2xl font-bold text-indigo-700 mb-3">4. Quyền và trách nhiệm của chúng tôi</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>Cung cấp dịch vụ ổn định, bảo mật và đúng cam kết.</li>
            <li>Có quyền tạm ngưng hoặc chấm dứt cung cấp dịch vụ nếu phát hiện vi phạm.</li>
            <li>Bảo vệ thông tin cá nhân của bạn theo Chính sách bảo mật.</li>
          </ul>
        </section>

        {/* Sửa đổi điều khoản */}
        <section>
          <h2 className="text-2xl font-bold text-indigo-700 mb-3">5. Sửa đổi điều khoản</h2>
          <p>
            Chúng tôi có thể cập nhật hoặc thay đổi Điều khoản Sử dụng này vào bất kỳ thời điểm nào. 
            Các thay đổi sẽ được thông báo trên website và có hiệu lực ngay khi đăng tải.
          </p>
        </section>

        {/* Liên hệ */}
        <section>
          <h2 className="text-2xl font-bold text-indigo-700 mb-3">6. Liên hệ</h2>
          <p>Nếu có thắc mắc về Điều khoản Sử dụng, vui lòng liên hệ:</p>
          <p className="mt-2">
            📧 Email:{" "}
            <a
              href="mailto:support@website.com"
              className="text-indigo-600 hover:underline"
            >
              support@website.com
            </a>
          </p>
          <p>📞 Hotline: 0123 456 789</p>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
