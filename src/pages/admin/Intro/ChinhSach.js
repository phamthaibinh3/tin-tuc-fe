import React from "react";
import Header from "../../../component/Header";
import Footer from "../../../component/Footer";

export default function ChinhSach() {
  return (
    <div className="bg-gray-50 text-gray-800">
      {/* Header */}
      <Header/>
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-10 shadow-lg">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl font-extrabold mb-3">Chính Sách Bảo Mật</h1>
          <p className="text-lg text-indigo-100">
            Chúng tôi cam kết bảo vệ thông tin cá nhân và quyền riêng tư của bạn.
          </p>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-6 py-12 space-y-12 leading-relaxed">
        
        {/* Giới thiệu */}
        <section>
          <h2 className="text-2xl font-bold text-indigo-700 mb-3">
            1. Giới thiệu
          </h2>
          <p>
            Chúng tôi hiểu rằng quyền riêng tư là vô cùng quan trọng đối với bạn.
            Chính sách này mô tả cách chúng tôi thu thập, sử dụng, và bảo vệ thông
            tin cá nhân của bạn khi bạn sử dụng website và dịch vụ của chúng tôi.
          </p>
        </section>

        {/* Thông tin thu thập */}
        <section>
          <h2 className="text-2xl font-bold text-indigo-700 mb-3">
            2. Thông tin chúng tôi thu thập
          </h2>
          <ul className="list-disc list-inside space-y-2">
            <li>
              <strong>Thông tin cá nhân:</strong> Họ tên, email, số điện thoại,
              địa chỉ giao hàng, và thông tin thanh toán.
            </li>
            <li>
              <strong>Dữ liệu kỹ thuật:</strong> Địa chỉ IP, loại trình duyệt,
              thiết bị, hệ điều hành và lịch sử truy cập.
            </li>
            <li>
              <strong>Thông tin hành vi:</strong> Các trang bạn xem, sản phẩm bạn
              quan tâm và hoạt động mua sắm.
            </li>
          </ul>
        </section>

        {/* Cách sử dụng */}
        <section>
          <h2 className="text-2xl font-bold text-indigo-700 mb-3">
            3. Cách chúng tôi sử dụng thông tin
          </h2>
          <p>Thông tin được thu thập sẽ được sử dụng để:</p>
          <ul className="list-disc list-inside space-y-2">
            <li>Cung cấp và cải thiện dịch vụ.</li>
            <li>Xử lý đơn hàng và thanh toán.</li>
            <li>Gửi thông báo, ưu đãi và tin tức liên quan.</li>
            <li>Phân tích dữ liệu nhằm tối ưu trải nghiệm người dùng.</li>
          </ul>
        </section>

        {/* Bảo mật */}
        <section>
          <h2 className="text-2xl font-bold text-indigo-700 mb-3">
            4. Bảo mật dữ liệu
          </h2>
          <p>
            Chúng tôi áp dụng nhiều biện pháp bảo mật như mã hóa SSL, tường lửa và
            kiểm soát truy cập nghiêm ngặt để bảo vệ dữ liệu cá nhân của bạn.
          </p>
        </section>

        {/* Quyền của người dùng */}
        <section>
          <h2 className="text-2xl font-bold text-indigo-700 mb-3">
            5. Quyền của bạn
          </h2>
          <ul className="list-disc list-inside space-y-2">
            <li>Truy cập, chỉnh sửa hoặc xóa thông tin cá nhân.</li>
            <li>Yêu cầu ngừng gửi email quảng cáo.</li>
            <li>Phản hồi hoặc khiếu nại về việc sử dụng thông tin.</li>
          </ul>
        </section>

        {/* Liên hệ */}
        <section>
          <h2 className="text-2xl font-bold text-indigo-700 mb-3">
            6. Liên hệ
          </h2>
          <p>
            Nếu bạn có bất kỳ câu hỏi nào về Chính sách bảo mật này, vui lòng liên
            hệ qua:
          </p>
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
      <Footer/>
    </div>
  );
}
